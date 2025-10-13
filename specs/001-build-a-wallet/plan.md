# Implementation Plan: QF Network Wallet Connection System

**Branch**: `001-build-a-wallet` | **Date**: 2025-10-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-build-a-wallet/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implement a comprehensive wallet connection system for QF Network asset management using polkadot-api for blockchain integration and React Context for state management. The system provides automatic wallet extension discovery, account selection, session persistence, and error handling with a focus on user experience and type safety.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript 5.0+, React 19, Node.js 18+
**Primary Dependencies**: polkadot-api, polkadot-api/pjs-signer, React Context, TanStack Query, shadcn/ui, TailwindCSS
**Storage**: Browser localStorage for connection persistence, no server-side storage required
**Testing**: Vitest for unit tests, React Testing Library for component tests, Playwright for E2E
**Target Platform**: Modern browsers with web3 extension support (Chrome, Firefox, Safari)
**Project Type**: Web application - React SPA with blockchain integration
**Performance Goals**: <30s wallet connection, <2s account switching, <100ms UI updates
**Constraints**: Client-side only, no private key storage, graceful offline handling
**Scale/Scope**: Single-user interface, 5-10 wallet extensions support, <50 UI components

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**✅ I. QF Network Integration**
- Uses polkadot-api (PAPI) exclusively ✓
- QF Network testnet endpoint integration ✓
- Auto-generated TypeScript types from descriptors ✓

**✅ II. Development Standards**
- TypeScript with strict typing (no `any` usage) ✓
- Functional programming patterns ✓
- Immutable state management ✓

**✅ III. Component Architecture**
- Presentational components with minimal business logic ✓
- Custom hooks for blockchain operations ✓
- Clear TypeScript interfaces ✓

**✅ IV. State Management**
- TanStack Query for blockchain data caching ✓
- Real-time synchronization via PAPI subscriptions ✓
- Proper cleanup and error handling ✓

**✅ V. Security Requirements**
- No private key storage in application ✓
- Wallet extension signers only ✓
- Input validation and error handling ✓

**All gates passed** - proceeding with implementation.

## Project Structure

### Documentation (this feature)

```
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```
src/
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── wallet/             # WalletConnector, AccountSelector
│   └── layout/             # Header, Layout components
├── hooks/
│   ├── useWallet.ts        # Main wallet state management
│   ├── usePolkadotApi.ts   # PAPI client management
│   └── useLocalStorage.ts  # Persistence utilities
├── lib/
│   ├── wallet/
│   │   ├── detection.ts    # Extension discovery
│   │   ├── connection.ts   # Connection management
│   │   └── types.ts        # TypeScript interfaces
│   ├── polkadot/
│   │   ├── client.ts       # PAPI client setup
│   │   └── descriptors/    # QF Network descriptors
│   └── utils/
│       ├── formatting.ts   # Address truncation, etc.
│       └── storage.ts      # localStorage utilities
├── contexts/
│   └── WalletContext.tsx   # React Context provider
└── types/
    ├── wallet.ts          # Wallet-related types
    └── api.ts             # API response types

tests/
├── unit/                  # Hook and utility tests
├── integration/           # Component integration tests
└── e2e/                   # Playwright end-to-end tests
```

**Structure Decision**: Selected web application structure with React-focused organization. Components are organized by domain (wallet, layout, ui), with business logic abstracted to custom hooks and lib utilities. This structure supports the constitution's requirement for presentational components with minimal business logic while maintaining clear separation of concerns for blockchain operations.

## Complexity Tracking

*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
