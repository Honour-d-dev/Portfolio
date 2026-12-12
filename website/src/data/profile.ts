export const links = {
  email: 'honourumunna@gmail.com',
  github: 'https://github.com/Honour-d-dev',
  linkedin: 'https://www.linkedin.com/in/honour-umunna',
  portfolio: 'https://github.com/Honour-d-dev/Audits',
  sherlock: 'https://audits.sherlock.xyz/watson/Honour',
  cantina: 'https://cantina.xyz/u/Honour',
  cyfrin: 'https://profiles.cyfrin.io/u/honour',
  code4rena: 'https://code4rena.com/@Honour',
  bailsec: 'https://bailsec.io/',
  x: 'https://x.com/0x_Honour',
  solrepr: 'https://github.com/Honour-d-dev/SolRepr',
  treeSitter: 'https://github.com/Honour-d-dev/tree-sitter-solidity',
  cv: '/Honour-CV.pdf'
};

export const metrics = [
  { value: '17', label: 'private reviews' },
  { value: '18', label: 'public contests' },
  { value: '39', label: 'high findings' },
  { value: '26', label: 'medium findings' },
  { value: '3x', label: 'second places' },
  { value: '8x', label: 'top-10 finishes' }
];

export const privateReviews = [
  { date: 'Dec 2025', protocol: 'Kelp' },
  { date: 'Dec 2025', protocol: 'Symbiotic' },
  { date: 'Dec 2025', protocol: 'Vex' },
  { date: 'Nov 2025', protocol: 'Camelot/Grail' },
  { date: 'Nov 2025', protocol: 'Terminal' },
  { date: 'Sep 2025', protocol: 'Kelp' },
  { date: 'Sep 2025', protocol: 'Philippe' },
  { date: 'Aug 2025', protocol: 'Vaultedge' },
  { date: 'Jun 2025', protocol: 'Camelot' },
  { date: 'May 2025', protocol: '1inch Fusion' },
  { date: 'Apr 2025', protocol: 'Hermes' },
  { date: 'Apr 2025', protocol: 'Lista DAO/Moolah' },
  { date: 'Mar 2025', protocol: 'SPRO' },
  { date: 'Mar 2025', protocol: 'Nome Protocol' },
  { date: 'Feb 2025', protocol: 'MonolithicViter' },
  { date: 'Feb 2025', protocol: 'EarningsBay' },
  { date: 'Jan 2025', protocol: 'Parallel' }
];

export interface ProtocolWordmarkItem {
  name: string;
  wordmark: string;
}

const protocolWordmark = (name: string) => `/logos/wordmarks/${name}.png`;

export const privateProtocolWordmarks: ProtocolWordmarkItem[] = [
  { name: 'Kelp', wordmark: protocolWordmark('kelp') },
  { name: 'Symbiotic', wordmark: protocolWordmark('symbiotic') },
  { name: 'Camelot', wordmark: protocolWordmark('camelot') },
  { name: '1inch Fusion', wordmark: protocolWordmark('1inch') },
  { name: 'Lista DAO', wordmark: protocolWordmark('lista') },
  { name: 'Terminal', wordmark: protocolWordmark('terminal') },
  { name: 'Vaultedge', wordmark: protocolWordmark('vaultedge') },
  { name: 'Parallel', wordmark: protocolWordmark('parallel') }
];

export const publicProtocolWordmarks: ProtocolWordmarkItem[] = [
  { name: 'QuantAMM', wordmark: protocolWordmark('quantamm') },
  { name: 'TermMax', wordmark: protocolWordmark('termmax') },
  { name: 'Tokensoft', wordmark: protocolWordmark('tokensoft') },
  { name: 'Basin', wordmark: protocolWordmark('basin') },
  { name: 'Tadle', wordmark: protocolWordmark('tadle') },
  { name: 'Peapods', wordmark: protocolWordmark('peapods') },
  { name: 'ZeroLend', wordmark: protocolWordmark('zerolend') },
  { name: 'MagicSea', wordmark: protocolWordmark('magicsea') }
];

export const caseStudies = [
  {
    protocol: 'TermMax',
    severity: 'High (solo)',
    title: 'Unburned LP rewards distort later withdrawals',
    rootCause:
      'Withdrawn LP positions were burned without removing their associated reward allocation from the reward accounting.',
    impact:
      'Later withdrawals could receive inflated reward shares, causing total distributed rewards to exceed accrued rewards and reducing funds available to remaining LPs.',
    signal: 'Reward-accounting invariants across multi-step withdrawal state transitions',
    url: 'https://cantina.xyz/code/205f8ca3-27fc-4da2-a2e6-0d43e1c60a41/findings/45?preview=code',
    platform: 'Cantina'
  },
  {
    protocol: 'ZeroLend One',
    severity: 'High',
    title: 'Debt-share/unit confusion in liquidations',
    rootCause:
      'LiquidationLogic._calculateDebt treated debtShares as the underlying debt balance rather than converting between the two units.',
    impact:
      'During maximum liquidation, a position could be marked as no longer borrowing before its full debt was cleared, preventing further liquidation and leaving bad debt in the protocol.',
    signal: 'Share accounting and liquidation state-transition analysis',
    url: 'https://github.com/sherlock-audit/2024-06-new-scope-judging/issues/445',
    platform: 'Sherlock'
  },
  {
    protocol: 'Peapods',
    severity: 'High',
    title: 'Token-order assumption in liquidity calculation',
    rootCause:
      'AutoCompoundingPodLp._getSwapAmount assumed input tokens were already sorted.',
    impact:
      'For incorrectly ordered pairs, the calculation read the wrong Uniswap V2 reserve, causing incorrect swap amounts and unbalanced liquidity additions.',
    signal: 'External AMM assumptions and token-order invariants',
    url: 'https://github.com/sherlock-audit/2025-01-peapods-finance-judging/issues/421',
    platform: 'Sherlock'
  },
  {
    protocol: 'TermMax',
    severity: 'High',
    title: 'Flash liquidity can steal LP swap fees',
    rootCause:
      'calculateLpReward used elapsed market time rather than each liquidity position\'s actual active time when assigning rewards.',
    impact:
      'An attacker could provide and remove liquidity in one transaction, potentially with flash-loaned capital, and claim accrued swap fees belonging to longer-term LPs.',
    signal: 'Time-weighted reward accounting and flash-loan threat modeling',
    url: 'https://cantina.xyz/code/205f8ca3-27fc-4da2-a2e6-0d43e1c60a41/findings/54',
    platform: 'Cantina'
  }
];

export const contestHighlights = [
  {
    rank: '2nd',
    date: 'Dec 2024',
    contest: 'QuantAMM',
    platform: 'CodeHawks',
    findings: '3 High, 3 Medium (1 solo), 1 Low',
    url: 'https://codehawks.cyfrin.io/contests/cm4qsgohz00002pfyew98t8u4'
  },
  {
    rank: '2nd',
    date: 'Nov 2024',
    contest: 'TermMax',
    platform: 'Cantina',
    findings: '3 High (1 solo)',
    url: 'https://cantina.xyz/competitions/205f8ca3-27fc-4da2-a2e6-0d43e1c60a41'
  },
  {
    rank: '2nd',
    date: 'May 2024',
    contest: 'Tokensoft Distributor Contracts Update',
    platform: 'Sherlock',
    findings: '1 Medium',
    url: 'https://audits.sherlock.xyz/contests/285'
  },
  {
    rank: '4th',
    date: 'Jul 2024',
    contest: 'Basin',
    platform: 'Code4rena',
    findings: '2 High',
    url: 'https://code4rena.com/audits/2024-07-basin'
  },
  {
    rank: '6th',
    date: 'Jul 2024',
    contest: 'Tadle',
    platform: 'CodeHawks',
    findings: '8 High, 2 Low',
    url: 'https://codehawks.cyfrin.io/contests/clzcnh4o1000p11vucwtzgoro'
  },
  {
    rank: '7th',
    date: 'Jan 2025',
    contest: 'Peapods',
    platform: 'Sherlock',
    findings: '1 High, 6 Medium',
    url: 'https://audits.sherlock.xyz/contests/749'
  }
];

export const reviewAreas = [
  'liquid staking and restaking',
  'lending and liquidation systems',
  'AMMs and liquidity accounting',
  'vaults, yield, and reward distribution',
  'RWAs and token distribution',
  'perpetuals and derivatives',
  'cross-chain infrastructure',
];

export const solreprCapabilities = [
  'tree-sitter-based parsing with recovery for incomplete and invalid editor states',
  'custom HIR covering contracts, functions, variables, scopes, imports, inheritance, and expressions',
  'expression type inference, member resolution, overload handling, and semantic diagnostics',
  'Foundry, Hardhat, npm dependencies, remappings, and hybrid project layouts',
  'hover with inherited NatSpec, go to definition, workspace references, rename with prepareRename, context-aware completion, diagnostics, symbols, and folding',
  'Salsa-memoized semantic queries reused across interactive editor workloads'
];
