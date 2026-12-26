import { useState } from 'react';
import {
  ActionGroup,
  Button,
  CelebrationBurst,
  CountUp,
  LandingLayout,
  LandingLayoutFooter,
  LandingLayoutHeader,
  LandingLayoutHero,
  LandingLayoutSection,
  Link,
  Reveal,
  Spoiler,
  SpoilerContent,
  SpoilerSummary,
} from '../../src';

import './vip-landing.scss';

const perks = [
  ['Reserved slots', 'Join a busy server through a slot reserved for VIP players.'],
  ['Map voting', 'Nominate the next map and bring your favorite routes back into rotation.'],
  ['Profile badge', 'Show your support with a VIP badge beside your name on the leaderboard.'],
];

function VipPass() {
  return (
    <svg aria-hidden="true" viewBox="0 0 540 360" className="vip-page__pass">
      <rect
        x="49"
        y="52"
        width="448"
        height="270"
        rx="22"
        fill="var(--rush-color-brand)"
        transform="rotate(6 273 187)"
      />
      <g transform="rotate(-6 260 170)">
        <rect x="36" y="34" width="448" height="270" rx="22" fill="#191b20" stroke="#42454d" />
        <g fill="none" stroke="#393d46">
          {Array.from({ length: 19 }, (_, i) => (
            <path key={i} d={`M${145 + i * 9} 303 Q${225 + i * 10} 110 483 ${58 + i * 9}`} />
          ))}
        </g>
        <path fill="var(--rush-color-brand)" d="M66 58h9l-8 22h-9zm14 0h9l-8 22h-9z" />
        <g fill="white" fontWeight="800">
          <text x="96" y="77" fontSize="19">
            KZ-RUSH
          </text>
          <text
            x="58"
            y="215"
            fontSize="142"
            letterSpacing="-9"
            fontStyle="italic"
            fontWeight="900"
          >
            VIP
          </text>
          <text x="64" y="274" fontSize="13" letterSpacing="3">
            MEMBER PASS
          </text>
        </g>
        <g fill="var(--rush-color-brand)">
          <path d="M345 203l41-46-17-45h23l18 45-42 46zm35 0 41-46-17-45h23l18 45-42 46z" />
          <text x="455" y="76" fontSize="14" fontWeight="700" textAnchor="end">
            30 DAYS
          </text>
        </g>
        <path
          stroke="white"
          strokeWidth="26"
          strokeDasharray="2 3 5 2 3 4 1 4 3 2 6 3"
          d="M342 269h112"
        />
      </g>
    </svg>
  );
}

export function VipLanding() {
  const [active, setActive] = useState(false);

  return (
    <LandingLayout className="vip-page">
      <LandingLayoutHeader sticky>
        <ActionGroup justify="between">
          <Link className="vip-page__logo" href="#vip">
            KZ-RUSH
          </Link>
          <nav aria-label="VIP membership">
            <ActionGroup>
              <Link href="#perks">Perks</Link>
              <Link href="#faq">FAQ</Link>
              <Button href="#pass" size="sm">
                {active ? 'My VIP' : 'Get VIP'}
              </Button>
            </ActionGroup>
          </nav>
        </ActionGroup>
      </LandingLayoutHeader>

      <main>
        <LandingLayoutHero
          id="vip"
          media={
            <Reveal variant="scale">
              <VipPass />
            </Reveal>
          }
        >
          <Reveal>
            <span className="vip-page__eyebrow">KZ-Rush membership</span>
            <h1>
              Make every <em>run count.</em>
            </h1>
            <p>Get a reserved slot, vote for the next map and support the servers you play on.</p>
            <ActionGroup>
              <Button size="lg" href="#pass">
                {active ? 'View my pass' : 'Get VIP for $5'}
              </Button>
              <Link href="#perks">Explore perks ↓</Link>
            </ActionGroup>
          </Reveal>
        </LandingLayoutHero>

        <LandingLayoutSection spacing="compact" variant="muted" aria-label="Community statistics">
          <dl className="vip-page__stats">
            <div>
              <dt>Players</dt>
              <dd>
                <CountUp value={12480} locale="en-US" />
              </dd>
            </div>
            <div>
              <dt>Maps</dt>
              <dd>
                <CountUp value={2460} locale="en-US" />
              </dd>
            </div>
            <div>
              <dt>Runs</dt>
              <dd>
                <CountUp value={98312} locale="en-US" />
              </dd>
            </div>
          </dl>
        </LandingLayoutSection>

        <LandingLayoutSection id="perks" aria-labelledby="perks-title">
          <h2 id="perks-title">What comes with VIP</h2>
          <div className="vip-page__perks">
            {perks.map(([title, description], index) => (
              <Reveal key={title} delay={index * 100}>
                <span className="vip-page__eyebrow" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
        </LandingLayoutSection>

        <LandingLayoutSection
          id="pass"
          variant="muted"
          contentWidth="sm"
          className="vip-page__offer"
        >
          <div role="status">
            <h2>{active ? 'VIP activated' : '30 days of VIP for $5'}</h2>
            <p>
              {active
                ? 'Your pass is ready. Enjoy your next run!'
                : 'One payment. No automatic renewal.'}
            </p>
          </div>
          <Button
            size="lg"
            variant={active ? 'secondary' : 'default'}
            onClick={() => setActive(!active)}
          >
            {active ? 'Reset demo' : 'Simulate purchase'}
          </Button>
          <CelebrationBurst variant="confetti" trigger={active ? 'demo' : undefined} />
        </LandingLayoutSection>

        <LandingLayoutSection id="faq" contentWidth="sm" aria-labelledby="faq-title">
          <h2 id="faq-title">Frequently asked questions</h2>
          <Spoiler>
            <SpoilerSummary>Does VIP affect my ranking?</SpoilerSummary>
            <SpoilerContent>
              Everyone competes on the same leaderboard with the same movement rules.
            </SpoilerContent>
          </Spoiler>
          <Spoiler>
            <SpoilerSummary>What happens when my pass expires?</SpoilerSummary>
            <SpoilerContent>
              Your records stay on your profile. You can buy another pass whenever you like.
            </SpoilerContent>
          </Spoiler>
        </LandingLayoutSection>
      </main>

      <LandingLayoutFooter>
        <ActionGroup justify="between">
          <span>KZ-Rush VIP · Demo</span>
          <Link href="#vip">Back to top ↑</Link>
        </ActionGroup>
      </LandingLayoutFooter>
    </LandingLayout>
  );
}
