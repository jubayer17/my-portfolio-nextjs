"use client";

import { useId, useRef, useState } from "react";

import { resume } from "@/data/resume";

type Status = "idle" | "sending" | "sent" | "error";

const MAX_MESSAGE = 5000;

/**
 * The form is three ruled lines and a word.
 *
 * Behaviour kept from the previous build because it was already right: the
 * submit button is never disabled for an empty message — it reports the
 * problem and moves focus there, rather than silently ignoring the click —
 * and a non-JSON response from a proxy is handled as a network error instead
 * of surfacing as a parse failure.
 */
export default function ContactForm() {
    const id = useId();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [errMsg, setErrMsg] = useState("");
    const messageRef = useRef<HTMLTextAreaElement>(null);

    const empty = !message.trim();
    const sending = status === "sending";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (sending) return;

        if (empty) {
            setErrMsg("Please write a message before sending.");
            setStatus("error");
            messageRef.current?.focus();
            return;
        }

        setStatus("sending");
        setErrMsg("");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, message }),
            });

            const data = await res.json().catch(() => null);

            if (!res.ok) {
                throw new Error(data?.error ?? "Something went wrong. Please try again.");
            }

            setStatus("sent");
            setName("");
            setEmail("");
            setMessage("");
        } catch (err) {
            setErrMsg(
                err instanceof Error && err.message
                    ? err.message
                    : "Could not reach the server. Please check your connection."
            );
            setStatus("error");
        }
    };

    if (status === "sent") {
        return (
            <div className="border-t border-rule py-12" role="status">
                <p className="label label-signal">Sent</p>
                <p className="statement mt-4 max-w-[20ch]">Thanks — I&rsquo;ll reply soon.</p>
                <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="link nav-item mt-8 hover:text-ink"
                >
                    Write another ↗
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <div className="grid gap-x-8 sm:grid-cols-2">
                <div className="pt-6">
                    <label htmlFor={`${id}-name`} className="label">
                        Name
                    </label>
                    <input
                        id={`${id}-name`}
                        name="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                        className="field mt-2"
                        disabled={sending}
                    />
                </div>

                <div className="pt-6">
                    <label htmlFor={`${id}-email`} className="label">
                        Email
                    </label>
                    <input
                        id={`${id}-email`}
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        className="field mt-2"
                        disabled={sending}
                    />
                </div>
            </div>

            <div className="pt-8">
                <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor={`${id}-msg`} className="label">
                        Message <span className="text-ink-3">— required</span>
                    </label>
                    <span
                        className="label tnum"
                        style={
                            message.length > MAX_MESSAGE * 0.9
                                ? { color: "var(--signal-text)" }
                                : undefined
                        }
                    >
                        {message.length}/{MAX_MESSAGE}
                    </span>
                </div>

                <textarea
                    id={`${id}-msg`}
                    name="message"
                    ref={messageRef}
                    value={message}
                    onChange={(e) => {
                        setMessage(e.target.value);
                        // Clear the complaint as soon as they start typing.
                        if (status === "error" && e.target.value.trim()) setStatus("idle");
                    }}
                    rows={5}
                    required
                    aria-invalid={status === "error" && empty}
                    aria-describedby={status === "error" ? `${id}-error` : undefined}
                    maxLength={MAX_MESSAGE}
                    className="field mt-2 resize-y"
                    disabled={sending}
                />
            </div>

            {status === "error" && (
                <p
                    id={`${id}-error`}
                    role="alert"
                    className="label mt-4 border-l-2 pl-3 leading-relaxed"
                    style={{ borderColor: "var(--signal)", color: "var(--signal-text)" }}
                >
                    {errMsg}
                </p>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <button type="submit" disabled={sending} className="btn btn-solid">
                    {sending ? "Sending…" : "Send message"}
                </button>

                <a
                    href={resume.person.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link nav-item hover:text-ink"
                >
                    WhatsApp ↗
                </a>
            </div>
        </form>
    );
}
