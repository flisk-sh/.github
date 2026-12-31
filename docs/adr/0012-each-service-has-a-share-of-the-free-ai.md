# ADR-0012: Each service has a share of the free Workers AI allowance

- Status: Accepted
- Date: 2026-12-25

## Context

Cloudflare gives the whole account [10,000 neurons a day](https://developers.cloudflare.com/workers-ai/platform/pricing/) for free, until 00:00 UTC. When they are used up, Workers AI refuses every call from every service.

On 2026-12-25, before noon UTC, translate.flisk.si answered 502 to every new text. Both of its models were refused within 0.3 seconds, and speech on inference.flisk.si said that the day's allowance was used up. We did not read the error text in Cloudflare's logs, and we did not measure which service used how much.

The limits we had could not prevent it:

- Most count requests, one feature at a time, and nobody had added them up. In Inference alone, four neuron budgets allow 5,500 + 2,000 + 2,000 + about 2,800 a day, and keyed speech, pictures, vision and the agent come on top.
- Search and Translate had no daily limit. Reading a photo in Chat had none either.

## Decision

1. **Each service stops at its own share, counted in neurons over all its models and features.** Limits per feature stay, below the share.

| Service | Share a day | How it is held |
| --- | --- | --- |
| Inference | 4,500 | `AI_SHARE_NEURONS`, D1 |
| Chat | 500 | `AI_SHARE_NEURONS`, D1 |
| Translate | 1,200 | `AI_SHARE_NEURONS`, Durable Object |
| Search | 500 | `AI_SHARE_NEURONS`, Durable Object |
| Helpdock answers | about 2,700 | 15 answers a day, as before |
| Kept free | 600 | Voto, and the error of our estimates |

2. **A call is counted before it runs, by an estimate, and corrected by the tokens the answer reports.** A day that has reached its share is refused, so a service can end over it by about one call.
3. **A counter that fails lets the call through.** Cloudflare's own limit still holds.
4. **Inside Chat, homework from photos keeps to the first half of the share (650).** It asks free OpenRouter models first, and Workers AI only when they are busy. One long answer can cost about 240 neurons, so without this rule six of them would use up all of Chat's share. Each is counted at its longest before it runs, so many at once cannot pass the half either. The other half stays for voice, backup answers and pictures.
5. **A person is told what happened:** that today's free part is used up and when it is back, never a 502.
6. **A new service that uses Workers AI gets a row here first.** The rows must stay under 10,000 together.

**Change of 2026-12-31** (the owner: all AI goes through Inference). Chat's speech to text and Gardener's calls run in Inference now, so their neurons moved there: 800 from Chat (speech, reading and drawing pictures, classifiers, homework) and Gardener's 1,800. Gardener keeps its 6 calls a day.

## Considered options

- **One counter for all services.** It would let a busy service use what a quiet one leaves. Not now: every AI call would depend on one more service, and a busy service could still empty it, which is the problem.
- **Only a clear message.** Rejected: Translate would still stop when another service is busy.
- **Workers Paid.** Not proposed: the owner asked for no paid plan.
- **A free model elsewhere as a backup for Translate.** Not now: it would send people's texts to one more company, which is the owner's decision.

## Consequences

- Inference reaches its ceiling earlier than its old limits allowed. Chat, the agent and the guest AI then answer from the free OpenRouter models; speech, pictures and vision wait until 00:00 UTC.
- Translate does about 75 short new translations a day, or 8 to 10 long ones. Kept translations do not count.
- Wolf, the free AI that answers first in Chat, runs in Inference and counts there. Chat's share is for what Chat itself asks Workers AI: a backup answer is about 150 neurons for a plain question and 300 with all the rules.
- Homework from photos is on for everybody since 2026-12-25.
- What a quiet service does not use is not given to a busy one.
- The shares are a first guess. After a week, compare them with the numbers in the Cloudflare dashboard.
- The shares hold only once all four services have the change.
