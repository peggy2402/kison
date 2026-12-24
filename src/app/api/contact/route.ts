import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  projectType?: string;
  message?: string;
  locale?: "vi" | "en";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const company = body.company?.trim() ?? "";
    const projectType = body.projectType?.trim() ?? "";
    const message = body.message?.trim() ?? "";
    const locale = body.locale === "en" ? "en" : "vi";

    if (!name || name.length < 2) {
      return NextResponse.json(
        {
          error:
            locale === "vi"
              ? "Vui lòng nhập họ tên (ít nhất 2 ký tự)."
              : "Please enter your name (at least 2 characters).",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        {
          error:
            locale === "vi"
              ? "Vui lòng nhập địa chỉ email hợp lệ."
              : "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    if (!projectType) {
      return NextResponse.json(
        {
          error:
            locale === "vi"
              ? "Vui lòng chọn loại dự án."
              : "Please select a project type.",
        },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        {
          error:
            locale === "vi"
              ? "Vui lòng mô tả ngắn gọn dự án (ít nhất 10 ký tự)."
              : "Please provide a brief project description (at least 10 characters).",
        },
        { status: 400 }
      );
    }

    const discordWebhookUrl = process.env.DISCORD_CONTACT_URL?.trim();

    if (discordWebhookUrl) {
      const discordResponse = await fetch(discordWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: "KISON SOFTWARE — Contact",
          embeds: [
            {
              title: "New Project Inquiry",
              color: 0x2934bc,
              fields: [
                { name: "Name", value: name, inline: true },
                { name: "Email", value: email, inline: true },
                {
                  name: "Company",
                  value: company || "N/A",
                  inline: true,
                },
                { name: "Project Type", value: projectType, inline: false },
                { name: "Message", value: message.slice(0, 1024), inline: false },
              ],
              timestamp: new Date().toISOString(),
              footer: {
                text: "KISON SOFTWARE Contact Portal",
              },
            },
          ],
        }),
      });

      if (!discordResponse.ok) {
        return NextResponse.json(
          {
            error:
              locale === "vi"
                ? "Không thể gửi thông báo tới hệ thống tiếp nhận. Vui lòng thử lại hoặc liên hệ trực tiếp qua email."
                : "Unable to forward inquiry to our notification channel. Please try again or email us directly.",
          },
          { status: 502 }
        );
      }
    } else {
      console.warn(
        "[KISON CONTACT] DISCORD_CONTACT_URL is not configured in environment variables."
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          locale === "vi"
            ? "Cảm ơn bạn! Yêu cầu của bạn đã được gửi tới KISON SOFTWARE."
            : "Thank you. Your inquiry has been received by KISON SOFTWARE.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        error: "Invalid request payload. Please try again.",
      },
      { status: 400 }
    );
  }
}
