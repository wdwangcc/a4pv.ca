import type { Metadata } from "next";
import Section from "@/components/Section";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "Our Charter | Action for Public Voice",
  description:
    "A summary of the founding charter (纲领) of Action for Public Voice Association (APV).",
};

export default function ConstitutionPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pt-12 pb-6 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground/50">
          Governance &middot; 组织文件
        </p>
        <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
          民声行动会纲领
        </h1>
        <h2 className="mb-4 text-xl font-semibold text-foreground/80 sm:text-2xl">
          Our Charter
        </h2>
        <p className="mx-auto max-w-2xl text-foreground/70">
          Adopted December 2, 2026. This page summarizes the full charter (纲领) of
          Action for Public Voice Association (民声行动会 / APV) in plain language,
          bilingually. The charter itself, together with our bylaws (章程), governs
          the organization.
        </p>
      </section>

      <Section eyebrow="I. 总则 &middot; General" title="Name, Nature & Purpose">
        <div className="max-w-2xl space-y-3 text-foreground/70">
          <p>
            <strong>Name:</strong> 民声行动会, registered in BC as Action for Public
            Voice Association, known day-to-day as Action for Public Voice (APV).
          </p>
          <p>
            <strong>Nature:</strong> An independent, non-profit community civic
            organization.
          </p>
          <p>
            <strong>Purpose (宗旨):</strong> Gather public voice, earn trust, work
            together, build community &mdash; 汇聚民声，赢得信任，齐心协力，共建社区.
          </p>
          <p>
            <strong>Vision (愿景):</strong> Build a community with warmth, strength,
            and a sense of responsibility.
          </p>
          <p>
            <strong>Motto (口号):</strong> Turning Voices into Action &middot;
            汇聚民声，付诸行动.
          </p>
        </div>
      </Section>

      <Section eyebrow="II. 立场 &middot; Position" title="Independent & Rooted in Canada">
        <div className="max-w-2xl space-y-3 text-foreground/70">
          <p>
            <strong>Independence & cooperation:</strong> Not affiliated with or
            controlled by any political party, government, or foreign organization,
            though APV may cooperate with like-minded Canadian organizations.
          </p>
          <p>
            <strong>Rooted in Canada:</strong> Respects the rule of law, democracy,
            and multiculturalism; follows local laws and regulations; focuses on the
            interests of the community in Canada.
          </p>
          <p>
            <strong>Judged on values & track record:</strong> APV is not a rubber
            stamp for any party. In municipal elections we weigh the person; in
            provincial and federal elections we weigh both party platform and
            candidate performance, based on alignment with our values and community
            interest. Where a candidate is unfamiliar, we may reference their
            party&apos;s platform.
          </p>
          <p>
            <strong>Volunteers & external action:</strong> Volunteers serve in line
            with the association&apos;s position. When speaking or acting in
            APV&apos;s name, the association&apos;s collective position governs.
          </p>
        </div>
      </Section>

      <Section eyebrow="III. 核心价值 &middot; Core Values" title="What Guides Us">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card title="行动 Action">
            Actions matter more than words &mdash; once we agree with the charter, we
            act on it.
          </Card>
          <Card title="包容 Inclusion">
            Seek common ground, respect differences, don&apos;t let disagreement
            damage community ties.
          </Card>
          <Card title="正义 Justice">
            Stand up in the face of injustice and uphold fairness.
          </Card>
          <Card title="责任 Responsibility">
            Take ownership, act proactively, and be accountable to community and
            members.
          </Card>
        </div>
      </Section>

      <Section eyebrow="IV. 主要工作 &middot; Main Work" title="Mutual Aid is the Foundation">
        <p className="mb-6 max-w-2xl text-foreground/70">
          Mutual aid builds trust; trust builds public opinion; public opinion builds
          power &mdash; 有互助才有信任，有信任才有民意，有民意才有力量.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          <Card title="1. 爱心互助 Mutual Aid">
            Voluntarily help member residents with real difficulties, within our
            means; organize support when members face injustice.
          </Card>
          <Card title="2. 社区之声 Community Voice">
            Collect residents&apos; concerns and bring important issues to
            government.
          </Card>
          <Card title="3. 市政之窗 Civic Watch">
            Track issues until government responds; track elected officials and
            candidates&apos; records and promises as a reference for elections.
          </Card>
          <Card title="4. 社区活动 Community Activities">
            Public-benefit activities, community service, neighborhood gatherings,
            cultural exchange, and public forums (百家讲坛).
          </Card>
          <Card title="5. 人才培养与接力 Talent & Succession">
            Discover talent through mutual aid, develop it through action, and put it
            forward in elections. Help members understand local political institutions
            and public affairs; participate in elections and consultations; support
            suitable candidates. Leadership positions have fixed terms, and leaders are
            responsible for developing successors so APV does not depend on any one
            person.
          </Card>
        </div>
      </Section>

      <Section eyebrow="V. 会员 &middot; Membership" title="Joining & Member Rights">
        <div className="max-w-2xl space-y-3 text-foreground/70">
          <p>
            <strong>Joining:</strong> Anyone who agrees with APV&apos;s mission may
            join for free; joining and leaving are both voluntary.
          </p>
          <p>
            <strong>Rights & duties:</strong> Members may take part in activities,
            raise issues, and exercise oversight and criticism; in turn, members are
            expected to uphold the association&apos;s positions and its discipline.
          </p>
          <p className="text-sm text-foreground/50">
            Further detail on member rights and duties is set out in APV&apos;s
            bylaws (章程).
          </p>
        </div>
      </Section>

      <Section eyebrow="VI. 决策 &middot; Governance" title="How We Govern Ourselves">
        <div className="max-w-2xl space-y-3 text-foreground/70">
          <p>
            <strong>Principle:</strong> Governance is institution-based, not
            person-based &mdash; collective governance, shared leadership,
            decentralized autonomy, and joint accountability. Positions represent
            responsibility, not privilege; APV&apos;s power, resources, and
            continuity do not depend on any individual.
          </p>
          <p>
            <strong>General Members&apos; Assembly:</strong> The highest authority;
            elects the Board of Directors (理事).
          </p>
          <p>
            <strong>Board of Directors (理事会):</strong> All directors together;
            elects the Standing Directors (常务理事) per the bylaws.
          </p>
          <p>
            <strong>Standing Executive Committee (常务理事会):</strong> The
            day-to-day decision-making body, chaired by the President (理事长); a
            majority of standing directors must be present to vote.
          </p>
          <p>
            <strong>Division of decision-making:</strong> The Standing Committee sets
            direction, rules, and delegated authority; working groups, city chapters,
            and project teams decide independently within their mandate and are
            accountable for their results.
          </p>
          <p>
            <strong>Transparency:</strong> Standing Committee decisions are promptly
            communicated to members, and member feedback is promptly relayed upward
            &mdash; two-way transparency, open to oversight.
          </p>
          <p>
            <strong>Emergencies:</strong> When urgent and there is no time to convene
            a meeting, the President may act first, then must report to the Standing
            Committee for ratification within 72 hours.
          </p>
          <p>
            <strong>Democratic centralism:</strong> Full discussion, minority yields
            to majority, and unified execution once a decision is made &mdash; no one
            holds a veto.
          </p>
          <p>
            <strong>Voting:</strong> One person, one vote. In a tie (including a tie
            caused by abstentions), the President casts an extra half-vote.
          </p>
          <p>
            <strong>Unified external voice:</strong> Before APV has taken a position,
            no individual may speak for the association; once acting in APV&apos;s
            name, individuals follow the collective decision &mdash; for example, once
            APV has deliberated and decided a position on an election, members are
            asked to vote accordingly where reasonably possible.
          </p>
        </div>
      </Section>

      <Section eyebrow="VII. 纪律 &middot; Discipline" title="Code of Conduct">
        <div className="max-w-2xl space-y-3 text-foreground/70">
          <p>
            <strong>Code:</strong> Comply with the law and this charter; do not use
            the association to pursue personal gain.
          </p>
          <p>
            <strong>Enforcement:</strong> Depending on severity &mdash; a reminder,
            a warning, suspension of membership, or expulsion.
          </p>
        </div>
      </Section>

      <Section eyebrow="VIII. 经费 &middot; Funding" title="How We Fund Our Work">
        <div className="max-w-2xl space-y-3 text-foreground/70">
          <p>
            <strong>Sources:</strong> Voluntary donations and lawful fundraising; APV
            does not accept donations tied to political conditions sought for private
            benefit.
          </p>
          <p>
            <strong>Transparency:</strong> Accounts are public; details are set out
            in the bylaws.
          </p>
        </div>
      </Section>

      <Section eyebrow="IX. 附则 &middot; Supplementary Provisions" title="Adoption & Amendment">
        <div className="max-w-2xl space-y-3 text-foreground/70">
          <p>
            <strong>Adoption:</strong> This charter was adopted by unanimous consent
            of the founding Standing Directors.
          </p>
          <p>
            <strong>Amendment:</strong> Future amendments require a proposal from at
            least one-third of Standing Directors, written notice to all Standing
            Directors in advance with the proposed changes attached, and approval by
            at least two-thirds of all Standing Directors (absent directors may vote
            in writing).
          </p>
          <p>
            <strong>Timing:</strong> As a rule, amendments are reviewed only once a
            year at the annual meeting. A rejected amendment may not be resubmitted
            within a year, except where a change in law requires it.
          </p>
          <p>
            <strong>Charter & bylaws:</strong> This charter sets out APV&apos;s
            mission and action framework; detailed rules on membership, elections,
            recall, and finance follow APV&apos;s bylaws (章程).
          </p>
          <p>
            <strong>Interpretation:</strong> This charter is interpreted by the
            Standing Executive Committee.
          </p>
        </div>
      </Section>
    </>
  );
}
