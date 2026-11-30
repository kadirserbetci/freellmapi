# WhatsApp Business Chat Agent

A small customer-service agent for the **WhatsApp Business Platform (Cloud API)**
that answers your customers with free LLMs through your FreeLLMAPI router.
It is plain Node.js with **no dependencies**.

```
Customer ──WhatsApp──▶ Meta Cloud API ──webhook──▶ this agent ──/v1/chat/completions──▶ FreeLLMAPI
        ◀─────────────────────────── Graph API /messages ◀──────────┘
```

## What it does

- **Answers from your business info.** You write hours, prices, policies and FAQ
  in a Markdown file. The model answers only from that file and says when it
  doesn't know.
- **Replies in the customer's language.** It answers in whatever language the
  customer writes in, or you can set one fixed language.
- **Remembers each customer's conversation.** It keeps the last N turns per
  customer and forgets a chat after it has been idle for a while.
- **Hands off to a person.** If the customer asks for one ("temsilci", "human",
  "canlı destek"…), or the model decides it can't help (refunds, complaints,
  anger), the bot replies once, goes silent for that customer, and sends the
  operator's WhatsApp a short transcript with a `wa.me` link.
- **Lets the operator control it from WhatsApp.** From the operator number:
  `/bot <number>` turns the bot back on for a customer, `/human <number>` pauses
  it, and `/handoffs` lists customers who are with a person.
- **Respects opt-out.** A customer can send `STOP`/`DUR` to turn the bot off and
  `START`/`BAŞLA` to turn it back on. `/reset` clears their history.
- **Handles real webhook traffic safely:**
  - Checks every request's `X-Hub-Signature-256` signature.
  - Acknowledges the webhook immediately and does the slow LLM work afterwards.
  - Ignores Meta's retries of a message it already handled.
  - Handles one customer's messages in the order they arrived.
  - Limits how many messages each customer can send per minute.
  - Marks messages as read and shows "typing…" while it works.
  - Splits replies longer than 4096 characters into several messages.
  - Removes `<think>` blocks that reasoning models sometimes leak.
- **Handles buttons, list replies, locations and media captions.** It turns them
  into text the model can understand.

## Setup

1. **Run FreeLLMAPI** and add a few provider keys. Copy the unified API key from
   the Keys page.
2. **Create a Meta app.** At developers.facebook.com, create a **Business** app
   and add the **WhatsApp** product. From *WhatsApp → API Setup*, note the
   **Phone number ID**. Create a permanent token: a System User with the
   `whatsapp_business_messaging` permission. Copy the **App secret** from
   *App settings → Basic*.
3. **Configure and start the agent:**
   ```bash
   cd examples/whatsapp-business-agent
   cp .env.example .env               # fill in the values
   cp knowledge/business.example.md knowledge/business.md   # describe your business
   # set KNOWLEDGE_FILE=knowledge/business.md in .env
   npm start
   ```
4. **Make it public over HTTPS.** Meta requires HTTPS, for example
   `cloudflared tunnel --url http://localhost:8080` or a reverse proxy.
5. **Register the webhook.** In *WhatsApp → Configuration → Webhook*, set the
   callback URL to `https://<your-host>/webhook` and the verify token to your
   `WHATSAPP_VERIFY_TOKEN`. Then subscribe to the **messages** field.
6. **Test it.** Send a WhatsApp message to your business number.

`GET /health` returns `{"ok":true}` for uptime checks.

## Configuration

Every option is listed with a comment in [`.env.example`](.env.example). The
ones you'll most likely change:

| Variable | Default | Meaning |
| --- | --- | --- |
| `LLM_MODEL` | `auto` | `auto` lets the router choose a free model. You can also pin a specific model ID. |
| `KNOWLEDGE_FILE` | – | The Markdown file with your business information, added to the system prompt. |
| `AGENT_LANGUAGE` | `auto` | `auto` replies in the customer's language. Set e.g. `Turkish` to always use one language. |
| `OPERATOR_WHATSAPP` | – | The number that receives handoff alerts and can send `/bot` / `/human` commands. |
| `HANDOFF_MINUTES` | `240` | How long the bot stays silent for a customer after a handoff. |
| `HISTORY_TURNS` | `12` | How many turns of history are kept per customer. |
| `RATE_LIMIT_PER_MINUTE` | `8` | How many messages one customer may send per minute. |

The system prompt is in [`src/prompt.js`](src/prompt.js). Edit it to change the
tone or the rules.

## Things to know

- **The 24-hour window.** WhatsApp only allows free-form messages within 24
  hours of the customer's last message. The bot always replies inside that
  window. Operator alerts also count as free-form messages, so the operator
  number needs to have messaged the business number in the last 24 hours.
  Otherwise the alert is rejected and logged. For alerts that always arrive,
  send an approved template from `#handoff` in `src/agent.js` instead.
- **Talking to the customer after a handoff.** A number on the Cloud API can't
  also be used in the regular WhatsApp Business app unless *coexistence* is
  enabled. You can enable coexistence, use a shared inbox that sits on the Cloud
  API, or reply from another number using the `wa.me` link.
- **State is in memory.** Conversations, handoffs and opt-outs are lost on
  restart, and only one replica can run. To run several replicas or survive
  restarts, back `ConversationStore` in `src/store.js` with Redis or SQLite
  using the same methods.
- **Privacy.** Customer messages are sent to whichever upstream provider the
  router picks. Pin `LLM_MODEL` to a provider whose data terms you accept if
  that matters for your business.

## Tests

```bash
npm test
```

The tests cover signature checking, webhook parsing, message splitting, the
Graph API request format, and every agent path (reply, history, retries,
handoff, operator commands, opt-out, rate limits, LLM failure, idle timeout,
message order). An HTTP test also sends a signed webhook through the real
server, with FreeLLMAPI and the Graph API replaced by local stand-ins.

---

## Türkçe özet

Bu örnek, WhatsApp Business Cloud API'ye gelen müşteri mesajlarını FreeLLMAPI
üzerinden ücretsiz modellerle yanıtlayan bir sohbet ajanıdır.

- `knowledge/business.md` dosyasına çalışma saatlerinizi, fiyatlarınızı ve
  kurallarınızı yazın. Ajan yalnızca bu bilgilere göre yanıt verir.
- Müşteri temsilci isterse ya da konu iade veya şikâyetse, bot konuşmayı bir
  çalışana devreder ve operatör numarasına bildirim gönderir. Operatör,
  `/bot <numara>` komutuyla botu o müşteri için yeniden açabilir.
- Müşteri `DUR` yazarsa bot susar, `BAŞLA` yazarsa yeniden yanıt verir.
- Kurulum için `.env.example` dosyasını `.env` olarak kopyalayın, değerleri
  doldurun, `npm start` ile başlatın ve Meta panelinde webhook adresini
  `https://<alan-adınız>/webhook` olarak girin.
