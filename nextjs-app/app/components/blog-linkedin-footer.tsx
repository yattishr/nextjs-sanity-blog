
"use client";

import { usePathname } from "next/navigation";

declare global {
    interface Window {
        dataLayer?: unknown[];
    }
}

declare global {
    interface Window {
        gtag?: (
            command: "event",
            eventName: string,
            parameters?: Record<string, string>
        ) => void;
    }
}

export default function BlogLinkedInFooter() {
    const pathname = usePathname();

    const handleLinkedInClick = () => {
        if (typeof window === "undefined") return;

        window.dataLayer = window.dataLayer || [];

        function gtag(...args: unknown[]) {
            window.dataLayer!.push(
                (function (...values: unknown[]) {
                    return arguments;
                })(...args)
            );
        }

        gtag("event", "linkedin_follow_click", {
            link_location: "blog_post_footer",
            link_destination: "hey_harvey_linkedin",
            article_path: pathname,
        });
    };

    return (
        <aside className="mt-12 rounded-xl border border-gray-200 bg-gray-50 p-6">
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
                Stay connected with Hey Harvey
            </h2>

            <p className="mb-4 leading-relaxed text-gray-700">
                Enjoyed this article? We&apos;re always exploring new ideas
                around AI, customer service, and better conversations.
                Follow us for practical insights, fresh ideas, and
                updates on what we&apos;re building.
            </p>

            <a
                href="https://www.linkedin.com/company/hey-harvey/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkedInClick}
                className="inline-flex rounded-lg bg-[#0A66C2] px-5 py-3 font-medium text-white hover:bg-[#004182]"
            >
                Follow Hey Harvey on LinkedIn ↗
            </a>
        </aside>
    );
}
