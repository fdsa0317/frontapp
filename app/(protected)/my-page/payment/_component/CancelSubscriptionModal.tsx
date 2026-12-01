"use client"

import { useState } from "react";

interface CancelSubscriptionModalProps {
    periodEnd: string;   // 이용 종료일 (2026-12-30 형식)
    isPending: boolean;  // 해지 요청 중이면 버튼 막기
    onClose: () => void;
    onConfirm: () => void;
}

// 구독 해지 팝업 (비밀번호 확인 + 안내 확인 체크해야 해지하기 활성화)
export default function CancelSubscriptionModal({ periodEnd, isPending, onClose, onConfirm }: CancelSubscriptionModalProps) {
    const [password, setPassword] = useState("");
    const [agreed, setAgreed] = useState(false);

    // TODO: 백엔드 해지 API(POST /subscriptions/me/cancel)가 비밀번호를 확인하지 않음 → 확인 기능이 생기면 password도 같이 보내기
    const canCancel = password.length > 0 && agreed && !isPending;

    const removedItems = [
        "기획서 AI 검토",
        "검토 보고서 PDF 다운로드",
        "Premium 배지",
    ];

    return (
        <div className="fixed inset-0 z-110 flex items-center justify-center bg-ink-900/50" onClick={onClose}>
            <div className="max-h-[90vh] w-130 overflow-y-auto rounded-[28px] bg-white p-9" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-[28px] font-bold leading-[1.4] text-ink-900">구독을 해지하시겠어요?</h2>
                <p className="mt-3 text-[17px] leading-[1.6] text-ink-800">
                    {periodEnd}까지는 계속 이용할 수 있어요. 이용 기간이 끝나면 아래 기능을 더 이상 쓸 수 없어요.
                </p>

                <div className="mt-7 h-[1.2px] bg-line-gray" />
                <ul className="flex flex-col gap-3 py-4">
                    {removedItems.map((item) => (
                        <li key={item} className="flex items-center gap-4 text-[17px] leading-[1.6]">
                            <span className="font-semibold text-danger">—</span>
                            <span className="text-ink-900">{item}</span>
                        </li>
                    ))}
                </ul>
                <div className="h-[1.2px] bg-line-gray" />

                <label className="mt-6 block">
                    <p className="text-lg font-semibold leading-normal text-ink-900">비밀번호 확인</p>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="mt-3 h-13 w-full rounded-xl border-[1.2px] border-line-strong bg-white px-4.75 text-lg text-ink-900 focus:border-sub focus:outline-none"
                    />
                </label>

                <label className="mt-5 flex cursor-pointer items-center gap-1">
                    <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="sr-only" />
                    {agreed ? (
                        <span className="flex h-6.25 w-7.25 items-center justify-center rounded-md bg-main-dark text-[17px] font-bold text-white">✓</span>
                    ) : (
                        <span className="h-6.25 w-7.25 rounded-md border-[1.5px] border-[#C9D2DC] bg-white" />
                    )}
                    <span className="ml-1 text-lg leading-[1.6] text-ink-900">안내 내용을 확인했어요</span>
                </label>

                <div className="mt-9 flex justify-end gap-2.5">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex h-12 items-center rounded-full border border-line bg-white px-6.5 text-lg font-semibold text-ink-700 shadow-[0px_4px_14px_0px_rgba(11,27,51,0.05)]"
                    >
                        취소
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={!canCancel}
                        className="flex h-12 items-center rounded-full border border-danger bg-white px-6.5 text-lg font-bold text-danger shadow-[0px_6px_16px_0px_rgba(229,72,77,0.25)] transition-colors enabled:hover:bg-danger enabled:hover:text-white disabled:opacity-40"
                    >
                        {isPending ? "해지 중" : "해지하기"}
                    </button>
                </div>
            </div>
        </div>
    );
}
