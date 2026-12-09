import type { Metadata } from "next";
import Section from "@/components/Section";
import Card from "@/components/Card";
import { locales, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "zh" ? "本会纲领 | 民声行动会" : "Our Charter | Action for Public Voice",
  };
}

export default async function ConstitutionPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  if (locale === "zh") {
    return (
      <>
        <section className="mx-auto max-w-5xl px-6 pt-12 pb-6 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground/50">
            组织文件
          </p>
          <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
            民声行动会纲领
          </h1>
          <p className="mx-auto max-w-2xl text-foreground/70">
            通过时间：2026年12月2日。本纲领是本会的理念与行动纲要；会员、选举、罢免、财务等具体规则，以协会章程为准。
          </p>
        </section>

        <Section eyebrow="上篇 理念" title="一、总则">
          <div className="max-w-2xl space-y-3 text-foreground/70">
            <p>
              <strong>名称：</strong>民声行动会。英文名 Action for Public Voice Association（以 BC 省注册核准为准），日常称 Action for Public Voice，缩写 APV。
            </p>
            <p>
              <strong>性质：</strong>独立、非营利的社区公民组织。
            </p>
            <p>
              <strong>宗旨：</strong>汇聚民声，赢得信任，齐心协力，共建社区。
            </p>
            <p>
              <strong>愿景：</strong>建设有温度、有力量、有责任感的社区。
            </p>
            <p>
              <strong>口号：</strong>汇聚民声，付诸行动 / Turning Voices into Action。
            </p>
          </div>
        </Section>

        <Section title="二、立场">
          <div className="max-w-2xl space-y-3 text-foreground/70">
            <p>
              <strong>独立与合作：</strong>不隶属或依附于任何政党、政府或团体，不受任何外国政府或组织影响。但不排除和理念相近的加拿大其他组织合作。
            </p>
            <p>
              <strong>立足加拿大：</strong>尊重法治、民主和多元文化，遵循本地法律法规与公共规则，关切加拿大社区利益。
            </p>
            <p>
              <strong>以理念和实绩为准：</strong>不做任何政党的铁票仓。市级选举重在看人；省级和联邦选举兼顾政党理念与候选人表现，以是否符合本会理念和社区利益为准；对候选人不熟悉时，参考其所属党派或团体的理念。
            </p>
            <p>
              <strong>义工同心：</strong>依协会立场参与服务，为认同的人和事付出。
            </p>
            <p>
              <strong>对外行动：</strong>以协会名义发声与行动时，以协会立场为准。
            </p>
          </div>
        </Section>

        <Section title="三、核心价值">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card title="行动">行大于言，认同纲领，即付诸行动。</Card>
            <Card title="包容">求同存异，尊重差异，不因分歧伤和气。</Card>
            <Card title="正义">面对不公，挺身而出，维护公平正义。</Card>
            <Card title="责任">勇于担当，主动付出，对社区与会员负责。</Card>
          </div>
        </Section>

        <Section title="四、主要工作">
          <p className="mb-6 max-w-2xl text-foreground/70">
            互助是根基：有互助才有信任，有信任才有民意，有民意才有力量。
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            <Card title="1. 爱心互助">
              在自愿和力所能及的情况下，协助居民会员解决实际困难；居民遭遇不公时，组织力量予以协助。
            </Card>
            <Card title="2. 社区之声">收集居民诉求，把重要议题提交政府。</Card>
            <Card title="3. 市政之窗">
              持续跟踪议题，直至政府答复；对民选官员和参选人进行足迹跟踪，记录其履职表现与承诺，供选举参考。
            </Card>
            <Card title="4. 社区活动">公益活动、社区服务、邻里联谊、文化交流和百家讲坛。</Card>
            <Card title="5. 人才培养与接力">
              在互助中发现人才，在行动中培养人才，在选举中推举人才；帮助会员了解本地政治制度与公共事务，提高参与意识和能力；参与选举和公共咨询，推举和支持合适的候选人。职务设任期，领导层负责培养接班人，使协会薪火相传，不依赖任何个人。
            </Card>
          </div>
        </Section>

        <Section eyebrow="中篇 组织" title="五、会员">
          <div className="max-w-2xl space-y-3 text-foreground/70">
            <p>
              <strong>加入：</strong>认同协会理念，即可免费加入会员；自愿加入，自愿退出。
            </p>
            <p>
              <strong>权利与义务：</strong>会员享有参加活动、提出议题、监督和批评的权利，负有维护协会立场、遵守纪律的义务。
            </p>
            <p className="text-sm text-foreground/50">
              关于会员的其他责权利，参见协会章程具体内容。
            </p>
          </div>
        </Section>

        <Section title="六、决策">
          <div className="max-w-2xl space-y-3 text-foreground/70">
            <p>
              <strong>治理原则：</strong>以制度而非个人为治理基础，实行集体治理、共享领导、分权自治、共同问责。职务代表责任，而非特权；不将组织的权力、资源和延续建立在对任何个人的依赖之上。全员参与，愿景驱动。
            </p>
            <p>
              <strong>会员大会：</strong>本会最高权力机构，选举产生理事。
            </p>
            <p>
              <strong>理事会：</strong>由全体理事组成，根据章程规定选举产生常务理事。
            </p>
            <p>
              <strong>常务理事会：</strong>是本会日常决策机构，由理事长主持；须过半数常务理事出席方可表决。
            </p>
            <p>
              <strong>分工决策：</strong>常务理事会定方向、定规则、定授权；工作组、城市站和项目团队在授权范围内自主决策，对结果负责。
            </p>
            <p>
              <strong>决策公开：</strong>常务理事会的决定及时向会员通报，会员意见及时向上反映，双向透明，接受监督。
            </p>
            <p>
              <strong>紧急处置：</strong>情况紧急、来不及开会时，理事长可先行处置，事后须在72小时内报常务理事会追认。
            </p>
            <p>
              <strong>民主集中制：</strong>充分讨论，少数服从多数，决定后一致执行；无人有一票否决权。
            </p>
            <p>
              <strong>表决：</strong>一人一票；平票时（含弃权造成的平票），理事长加半票。
            </p>
            <p>
              <strong>一致对外：</strong>协会未表态前，个人不得代表协会发声；以协会名义行动时服从集体决定。如选举中，协会反复研究后作出决定后，会员应尽量按协会倡导投票。
            </p>
          </div>
        </Section>

        <Section title="七、纪律">
          <div className="max-w-2xl space-y-3 text-foreground/70">
            <p>
              <strong>守则：</strong>遵守法律和本纲领；不利用协会谋私利。
            </p>
            <p>
              <strong>处理：</strong>违纪者视情节提醒、警告、暂停资格或劝退。
            </p>
          </div>
        </Section>

        <Section title="八、经费">
          <div className="max-w-2xl space-y-3 text-foreground/70">
            <p>
              <strong>来源：</strong>志愿捐款与合法筹资，不接受附带谋求私利之政治条件的捐款。
            </p>
            <p>
              <strong>公开：</strong>账目公开；具体操作参见章程有关章节。
            </p>
          </div>
        </Section>

        <Section eyebrow="下篇 附则" title="九、附则">
          <div className="max-w-2xl space-y-3 text-foreground/70">
            <p>
              <strong>通过与修改：</strong>本纲领由创会常务理事一致同意通过。以后修改，须经三分之一以上常务理事提议；修改须提前书面通知全体常务理事并附上修改内容，经全体常务理事三分之二以上同意方可生效。不能出席者可以书面表决。
            </p>
            <p>
              <strong>修改时间：</strong>纲领修改原则上每年只在年度会议上审议一次；被否决的修改，一年内不得再次提出；因法律变化必须修改的除外。
            </p>
            <p>
              <strong>纲领与章程：</strong>本纲领是本会的理念与行动纲要；会员、选举、罢免、财务等具体规则，以协会章程为准。
            </p>
            <p>
              <strong>解释：</strong>本纲领由常务理事会负责解释。
            </p>
          </div>
        </Section>
      </>
    );
  }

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
