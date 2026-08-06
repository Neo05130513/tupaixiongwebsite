"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bike,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  LoaderCircle,
  Store
} from "lucide-react";
import { FormEvent, useState } from "react";
import { leadTypeLabels, type LeadInput } from "@/lib/leads";

type LeadType = LeadInput["type"];

const typeOptions: Array<{
  value: LeadType;
  icon: typeof Store;
  title: string;
  description: string;
}> = [
  {
    value: "store",
    icon: Store,
    title: "门店合作",
    description: "有场地、有服务能力，希望开展租赁业务"
  },
  {
    value: "vehicle",
    icon: Bike,
    title: "车辆托管",
    description: "有车辆，希望进入平台运营网络"
  },
  {
    value: "asset",
    icon: CircleDollarSign,
    title: "资产合作",
    description: "有车辆或车辆采购资源，希望参与运营"
  }
];

const resourceOptions: Record<LeadType, string[]> = {
  store: ["单个门店", "2—5家门店", "6—20家门店", "20家以上"],
  vehicle: ["10辆以下", "10—50辆", "51—200辆", "200辆以上"],
  asset: ["50万元以内", "50—200万元", "200—500万元", "500万元以上"]
};

type FormState = {
  contactName: string;
  phone: string;
  city: string;
  district: string;
  businessName: string;
  resourceScale: string;
  experience: string;
  notes: string;
  consent: boolean;
  website: string;
};

const initialFormState: FormState = {
  contactName: "",
  phone: "",
  city: "",
  district: "",
  businessName: "",
  resourceScale: "",
  experience: "",
  notes: "",
  consent: false,
  website: ""
};

type LeadFormProps = {
  initialType?: LeadType;
};

export function LeadForm({ initialType = "store" }: LeadFormProps) {
  const [type, setType] = useState<LeadType>(initialType);
  const [form, setForm] = useState(initialFormState);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const updateField = <Key extends keyof FormState>(
    key: Key,
    value: FormState[Key]
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const selectType = (nextType: LeadType) => {
    setType(nextType);
    updateField("resourceScale", "");
    setStatus("idle");
    setMessage("");
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, ...form })
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "提交失败，请稍后重试");
      }

      setStatus("success");
      setMessage(result.message);
      setForm(initialFormState);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "提交失败，请稍后重试");
    }
  }

  if (status === "success") {
    return (
      <div className="lead-success">
        <CheckCircle2 size={48} />
        <span>申请已提交</span>
        <h2>我们已经收到你的合作资料</h2>
        <p>{message}</p>
        <button
          className="button button--dark"
          type="button"
          onClick={() => setStatus("idle")}
        >
          再提交一份申请
        </button>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <div className="lead-form__header">
        <span>01</span>
        <div>
          <h2>选择合作身份</h2>
          <p>我们会根据你拥有的资源匹配合作方案。</p>
        </div>
      </div>

      <div className="lead-type-grid">
        {typeOptions.map((option) => {
          const Icon = option.icon;
          return (
            <button
              type="button"
              className={
                type === option.value
                  ? "lead-type-card is-selected"
                  : "lead-type-card"
              }
              key={option.value}
              onClick={() => selectType(option.value)}
              aria-pressed={type === option.value}
            >
              <Icon size={22} />
              <strong>{option.title}</strong>
              <span>{option.description}</span>
            </button>
          );
        })}
      </div>

      <div className="lead-form__header">
        <span>02</span>
        <div>
          <h2>填写基本资料</h2>
          <p>带星号的内容用于初步审核和联系。</p>
        </div>
      </div>

      <div className="lead-form__fields">
        <label>
          <span>联系人姓名 *</span>
          <input
            name="contactName"
            autoComplete="name"
            value={form.contactName}
            onChange={(event) => updateField("contactName", event.target.value)}
            placeholder="请填写联系人姓名"
            required
          />
        </label>
        <label>
          <span>手机号码 *</span>
          <input
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="请输入11位手机号码"
            pattern="1[3-9][0-9]{9}"
            required
          />
        </label>
        <label>
          <span>所在城市 *</span>
          <input
            name="city"
            autoComplete="address-level1"
            value={form.city}
            onChange={(event) => updateField("city", event.target.value)}
            placeholder="例如：郑州"
            required
          />
        </label>
        <label>
          <span>所在区域</span>
          <input
            name="district"
            autoComplete="address-level2"
            value={form.district}
            onChange={(event) => updateField("district", event.target.value)}
            placeholder="例如：金水区"
          />
        </label>
        <label>
          <span>
            <Building2 size={15} />
            公司或门店名称
          </span>
          <input
            name="businessName"
            autoComplete="organization"
            value={form.businessName}
            onChange={(event) => updateField("businessName", event.target.value)}
            placeholder="没有可暂不填写"
          />
        </label>
        <label>
          <span>资源规模 *</span>
          <select
            name="resourceScale"
            value={form.resourceScale}
            onChange={(event) =>
              updateField("resourceScale", event.target.value)
            }
            required
          >
            <option value="">请选择{leadTypeLabels[type]}资源规模</option>
            {resourceOptions[type].map((option) => (
              <option value={option} key={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="lead-form__wide">
          <span>现有经验或资源情况</span>
          <input
            name="experience"
            value={form.experience}
            onChange={(event) => updateField("experience", event.target.value)}
            placeholder="例如：经营电动车维修门店3年，现有维修人员2名"
          />
        </label>
        <label className="lead-form__wide">
          <span>补充说明</span>
          <textarea
            name="notes"
            rows={5}
            value={form.notes}
            onChange={(event) => updateField("notes", event.target.value)}
            placeholder="可以说明希望合作的城市、车辆类型或其他需求"
          />
        </label>
        <label className="lead-form__honeypot" aria-hidden="true">
          <span>网站</span>
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(event) => updateField("website", event.target.value)}
          />
        </label>
      </div>

      <label className="lead-consent">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(event) => updateField("consent", event.target.checked)}
          required
        />
        <span>
          我已阅读并同意
          <Link href="/privacy" target="_blank">
            《隐私政策》
          </Link>
          ，同意途派熊为合作审核和联系目的处理以上信息。
        </span>
      </label>

      {status === "error" && (
        <p className="lead-form__error" role="alert">
          {message}
        </p>
      )}

      <button
        className="button button--primary button--large lead-submit"
        type="submit"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <LoaderCircle className="is-spinning" size={18} />
            正在提交
          </>
        ) : (
          <>
            提交{leadTypeLabels[type]}申请
            <ArrowRight size={18} />
          </>
        )}
      </button>
    </form>
  );
}
