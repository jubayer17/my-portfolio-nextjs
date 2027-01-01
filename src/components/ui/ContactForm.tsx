"use client";

import { useId, useRef, useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

const MAX_MESSAGE = 5000;

/**
 * Only the message is required. The button is never disabled for an empty one:
 * it says what is missing and moves the cursor there.
 */
export default function ContactForm({ email: mine }: { email: string }) {
    const id = useId();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [problem, setProblem] = useState("");
    const messageRef = useRef<HTMLTextAreaElement>(null);

    const empty = !message.trim();
    const sending = status === "sending";

    const send = async (e: React.FormEvent) => {
        e.preventDefault();
        if (sending) return;

        if (empty) {
            setProblem("Write a message first.");
            setStatus("error");
            messageRef.current?.focus();
            return;
        }

        setStatus("sending");
        setProblem("");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, message }),
            });
            // A proxy may answer with a page instead of JSON.
            const data = await res.json().catch(() => null);
            if (!res.ok) throw new Error(data?.error ?? "");
            setStatus("sent");
            setName("");
            setEmail("");
            setMessage("");
        } catch (err) {
            const reason = err instanceof Error && !(err instanceof TypeError) ? err.message : "";
            setProblem(
                reason || `The message did not go out. Try again, or write to ${mine}.`
            );
            setStatus("error");
        }
    };

    if (status === "sent") {
        return (
            <div role="status" className="write write--sent">
                <p>Message sent. I will write back soon.</p>
                <button type="button" className="lnk" onClick={() => setStatus("idle")}>
                    Write another message
                </button>
            </div>
        );
    }

    return (
        <form className="write" onSubmit={send} noValidate>
            <div className="field">
                <label htmlFor={`${id}-name`}>Name</label>
                <input
                    id={`${id}-name`}
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    disabled={sending}
                />
            </div>
            <div className="field">
                <label htmlFor={`${id}-email`}>Email, if you want an answer</label>
                <input
                    id={`${id}-email`}
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    disabled={sending}
                />
            </div>
            <div className="field field--wide">
                <label htmlFor={`${id}-message`}>
                    Message
                    {message.length > MAX_MESSAGE * 0.8 && (
                        <span>
                            {message.length} of {MAX_MESSAGE}
                        </span>
                    )}
                </label>
                <textarea
                    id={`${id}-message`}
                    name="message"
                    ref={messageRef}
                    value={message}
                    onChange={(e) => {
                        setMessage(e.target.value);
                        if (status === "error" && e.target.value.trim()) setStatus("idle");
                    }}
                    rows={4}
                    maxLength={MAX_MESSAGE}
                    required
                    aria-invalid={status === "error" && empty}
                    aria-describedby={status === "error" ? `${id}-problem` : undefined}
                    disabled={sending}
                />
            </div>
            {status === "error" && (
                <p id={`${id}-problem`} role="alert" className="write__problem">
                    {problem}
                </p>
            )}
            <button type="submit" className="btn" disabled={sending}>
                {sending ? "Sending" : "Send message"}
            </button>
        </form>
    );
}
