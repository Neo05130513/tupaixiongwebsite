"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Download,
  Inbox,
  LoaderCircle,
  LogOut,
  RefreshCw,
  Search,
  UserRoundCheck,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  leadStatusLabels,
  leadStatusValues,
  leadTypeLabels,
  type LeadRecord,
  type LeadStatus,
} from "@/lib/leads";

type LeadResponse = {
  records: LeadRecord[];
  total: number;
  matched: number;
  statusCounts: Record<LeadStatus, number>;
  message?: string;
};

const dateTimeFormatter = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function formatTime(value: string) {
  return dateTimeFormatter.format(new Date(value)).replace("/", "-");
}

function csvCell(value: string) {
  return '"' + value.replaceAll('"', '""') + '"';
}

export function AdminDashboard() {
  const [records, setRecords] = useState<LeadRecord[]>([]);
  const [summary, setSummary] = useState<LeadResponse["statusCounts"]>(
    () =>
      Object.fromEntries(
        leadStatusValues.map((status) => [status, 0]),
      ) as Record<LeadStatus, number>,
  );
  const [total, setTotal] = useState(0);
  const [queryInput, setQueryInput] = useState("");
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<LeadStatus>("new");
  const [draftNote, setDraftNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const selected = useMemo(
    () => records.find((record) => record.id === selectedId) || null,
    [records, selectedId],
  );

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setMessage("");
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (type) params.set("type", type);
    if (statusFilter) params.set("status", statusFilter);

    try {
      const response = await fetch("/api/admin/leads?" + params.toString(), {
        cache: "no-store",
      });
      if (response.status === 401) {
        window.location.assign("/admin/login");
        return;
      }
      const result = (await response.json()) as LeadResponse;
      if (!response.ok) throw new Error(result.message || "读取申请失败");
      setRecords(result.records);
      setSummary(result.statusCounts);
      setTotal(result.total);
      const firstRecord = result.records[0] || null;
      setSelectedId(firstRecord?.id || null);
      setDraftStatus(firstRecord?.status || "new");
      setDraftNote(firstRecord?.adminNote || "");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "读取申请失败");
    } finally {
      setLoading(false);
    }
  }, [query, type, statusFilter]);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadRecords(), 0);
    return () => window.clearTimeout(timer);
  }, [loadRecords]);

  function selectRecord(record: LeadRecord) {
    setSelectedId(record.id);
    setDraftStatus(record.status);
    setDraftNote(record.adminNote);
    setMessage("");
  }

  async function saveFollowUp() {
    if (!selected) return;
    setSaving(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/leads/" + selected.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: draftStatus, adminNote: draftNote }),
      });
      const result = (await response.json()) as {
        record: LeadRecord;
        message?: string;
      };
      if (response.status === 401) {
        window.location.assign("/admin/login");
        return;
      }
      if (!response.ok) throw new Error(result.message || "保存失败");
      setRecords((current) =>
        current.map((record) =>
          record.id === result.record.id ? result.record : record,
        ),
      );
      if (selected.status !== result.record.status) {
        setSummary((current) => ({
          ...current,
          [selected.status]: Math.max(0, current[selected.status] - 1),
          [result.record.status]: current[result.record.status] + 1,
        }));
      }
      setMessage("跟进信息已保存");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "保存失败");
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    window.location.assign("/admin/login");
  }

  function exportCsv() {
    const header = [
      "申请编号",
      "提交时间",
      "合作类型",
      "联系人",
      "手机号",
      "城市",
      "区域",
      "公司或门店",
      "资源规模",
      "经验资源",
      "申请说明",
      "跟进状态",
      "内部备注",
    ];
    const rows = records.map((record) => [
      record.id,
      record.submittedAt,
      leadTypeLabels[record.lead.type],
      record.lead.contactName,
      record.lead.phone,
      record.lead.city,
      record.lead.district,
      record.lead.businessName,
      record.lead.resourceScale,
      record.lead.experience,
      record.lead.notes,
      leadStatusLabels[record.status],
      record.adminNote,
    ]);
    const csv =
      "\uFEFF" +
      [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8" }),
    );
    link.download =
      "途派熊合作申请-" + new Date().toISOString().slice(0, 10) + ".csv";
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <main className="admin-dashboard">
      <header className="admin-topbar">
        <Link className="admin-brand" href="/">
          <span>
            <Image
              src="/brand/tupaixiong-logo.png"
              alt=""
              width={42}
              height={42}
            />
          </span>
          <div>
            <strong>途派熊</strong>
            <small>合作申请管理</small>
          </div>
        </Link>
        <div className="admin-topbar__actions">
          <a href="/apply" target="_blank">
            打开申请页
          </a>
          <button type="button" onClick={logout}>
            <LogOut size={16} /> 退出
          </button>
        </div>
      </header>

      <div className="admin-content">
        <div className="admin-page-title">
          <div>
            <span>LEAD MANAGEMENT</span>
            <h1>合作申请</h1>
            <p>查看官网提交记录，更新联系状态并保留内部跟进备注。</p>
          </div>
          <button
            type="button"
            className="admin-secondary-button"
            onClick={() => void loadRecords()}
          >
            <RefreshCw size={16} /> 刷新数据
          </button>
        </div>

        <section className="admin-summary-grid" aria-label="申请概览">
          <article>
            <Inbox size={20} />
            <span>全部申请</span>
            <strong>{total}</strong>
          </article>
          <article>
            <UserRoundCheck size={20} />
            <span>待联系</span>
            <strong>{summary.new}</strong>
          </article>
          <article>
            <CheckCircle2 size={20} />
            <span>有效意向</span>
            <strong>{summary.qualified}</strong>
          </article>
          <article>
            <CheckCircle2 size={20} />
            <span>已合作</span>
            <strong>{summary.signed}</strong>
          </article>
        </section>

        <section className="admin-workspace">
          <div className="admin-list-panel">
            <div className="admin-toolbar">
              <form
                className="admin-search"
                onSubmit={(event) => {
                  event.preventDefault();
                  setQuery(queryInput.trim());
                }}
              >
                <Search size={17} />
                <input
                  value={queryInput}
                  onChange={(event) => setQueryInput(event.target.value)}
                  placeholder="搜索姓名、手机号、城市或门店"
                />
                <button type="submit">搜索</button>
              </form>
              <select
                value={type}
                onChange={(event) => setType(event.target.value)}
                aria-label="合作类型筛选"
              >
                <option value="">全部类型</option>
                <option value="store">门店合作</option>
                <option value="vehicle">车辆托管</option>
                <option value="asset">资产合作</option>
              </select>
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="跟进状态筛选"
              >
                <option value="">全部状态</option>
                {leadStatusValues.map((value) => (
                  <option value={value} key={value}>
                    {leadStatusLabels[value]}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="admin-export-button"
                onClick={exportCsv}
                disabled={records.length === 0}
              >
                <Download size={16} /> 导出 CSV
              </button>
            </div>

            {message && <p className="admin-inline-message">{message}</p>}

            <div className="admin-table-wrap">
              {loading ? (
                <div className="admin-empty">
                  <LoaderCircle className="is-spinning" size={24} />{" "}
                  正在读取申请
                </div>
              ) : records.length === 0 ? (
                <div className="admin-empty">
                  <Inbox size={28} /> 暂无符合条件的合作申请
                </div>
              ) : (
                <table className="admin-lead-table">
                  <thead>
                    <tr>
                      <th>提交时间</th>
                      <th>合作类型</th>
                      <th>联系人</th>
                      <th>地区 / 规模</th>
                      <th>状态</th>
                      <th>
                        <span className="sr-only">查看</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map((record) => (
                      <tr
                        key={record.id}
                        className={
                          record.id === selectedId ? "is-selected" : ""
                        }
                        onClick={() => selectRecord(record)}
                      >
                        <td>{formatTime(record.submittedAt)}</td>
                        <td>
                          <span className="admin-type-pill">
                            {leadTypeLabels[record.lead.type]}
                          </span>
                        </td>
                        <td>
                          <strong>{record.lead.contactName}</strong>
                          <small>{record.lead.phone}</small>
                        </td>
                        <td>
                          <strong>
                            {record.lead.city}
                            {record.lead.district
                              ? " · " + record.lead.district
                              : ""}
                          </strong>
                          <small>{record.lead.resourceScale}</small>
                        </td>
                        <td>
                          <span
                            className={
                              "admin-status admin-status--" + record.status
                            }
                          >
                            {leadStatusLabels[record.status]}
                          </span>
                        </td>
                        <td>
                          <ChevronRight size={16} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <p className="admin-result-count">
              当前显示 {records.length} 条，全部共 {total} 条
            </p>
          </div>

          <aside className="admin-detail-panel">
            {!selected ? (
              <div className="admin-empty">
                <Inbox size={28} /> 选择一条申请查看详情
              </div>
            ) : (
              <>
                <div className="admin-detail-heading">
                  <div>
                    <span>{selected.id}</span>
                    <h2>{selected.lead.contactName}</h2>
                    <p>
                      {leadTypeLabels[selected.lead.type]} ·{" "}
                      {formatTime(selected.submittedAt)}
                    </p>
                  </div>
                  <span
                    className={"admin-status admin-status--" + selected.status}
                  >
                    {leadStatusLabels[selected.status]}
                  </span>
                </div>

                <dl className="admin-detail-list">
                  <div>
                    <dt>联系电话</dt>
                    <dd>
                      <a href={"tel:" + selected.lead.phone}>
                        {selected.lead.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>所在地区</dt>
                    <dd>
                      {selected.lead.city}
                      {selected.lead.district
                        ? " " + selected.lead.district
                        : ""}
                    </dd>
                  </div>
                  <div>
                    <dt>公司 / 门店</dt>
                    <dd>{selected.lead.businessName || "未填写"}</dd>
                  </div>
                  <div>
                    <dt>资源规模</dt>
                    <dd>{selected.lead.resourceScale}</dd>
                  </div>
                  <div>
                    <dt>经验或资源</dt>
                    <dd>{selected.lead.experience || "未填写"}</dd>
                  </div>
                  <div>
                    <dt>申请说明</dt>
                    <dd>{selected.lead.notes || "未填写"}</dd>
                  </div>
                </dl>

                <div className="admin-follow-up">
                  <h3>跟进记录</h3>
                  <label>
                    <span>处理状态</span>
                    <select
                      value={draftStatus}
                      onChange={(event) =>
                        setDraftStatus(event.target.value as LeadStatus)
                      }
                    >
                      {leadStatusValues.map((value) => (
                        <option value={value} key={value}>
                          {leadStatusLabels[value]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>内部备注</span>
                    <textarea
                      rows={6}
                      maxLength={2000}
                      value={draftNote}
                      onChange={(event) => setDraftNote(event.target.value)}
                      placeholder="记录沟通情况、下次跟进时间或合作判断"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={saveFollowUp}
                    disabled={saving}
                  >
                    {saving ? (
                      <LoaderCircle className="is-spinning" size={17} />
                    ) : (
                      <CheckCircle2 size={17} />
                    )}
                    {saving ? "正在保存" : "保存跟进信息"}
                  </button>
                </div>
              </>
            )}
          </aside>
        </section>
      </div>
    </main>
  );
}
