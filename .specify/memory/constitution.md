<!--
Sync Impact Report:
Version: 1.3.1 → 1.3.2 (Improved clarity while maintaining efficiency)
Structural Changes:
- Expanded compressed sections for better readability
- Returned to clear bullet points from semicolon flows
- Better section organization with logical grouping
- Balanced token efficiency (~40% reduction) with clarity
Templates requiring updates: ✅ all templates compatible
Follow-up TODOs: None - clarity optimization complete
-->

# QF Network Asset Manager Constitution

## I. QF Network Integration

Use polkadot-api (PAPI) exclusively for all blockchain interactions. Never use @polkadot/api (polkadot-js) for new implementations.

**Requirements:**

- Use QF Network descriptors from `.papi/descriptors` for type-safe operations
- Initialize PAPI clients with QF Network testnet endpoint (`wss://test.qfnetwork.xyz`)
- Leverage pre-generated metadata from `.papi/metadata/` for optimal performance

_Rationale: PAPI provides auto-generated TypeScript types, better tree-shaking, and superior developer experience._

## II. Development Standards

**TypeScript Practices:**

- Never use `any` - use `unknown` if type is truly unknown and narrow it down
- Define types as narrowly as possible using literal types and discriminated unions
- Leverage TypeScript's inference capabilities - avoid redundant type annotations
- Use `as const` for literal values to get the narrowest possible type
- Prefer tagged unions over optional properties for mutually exclusive states
- Use generic constraints rather than broad types
- Avoid type assertions - let the type system prove correctness

**Functional Programming:**

- Always prefer pure functions over stateful operations
- Treat data as immutable, use spread operators and array methods
- Build complex operations by composing simple, reusable functions
- Isolate side effects to dedicated hooks and effect handlers
- Use declarative patterns over imperative code
- Leverage map, filter, reduce over loops for data transformations
- Calculate values from existing state rather than storing redundant state
- Never mutate objects or arrays directly

_Rationale: Type safety prevents asset loss; functional programming reduces bugs and state mutation errors._

## III. Component Architecture

Components must be presentational with minimal business logic.

**Architecture Patterns:**

- Abstract all blockchain operations to `lib/` folder and custom hooks
- Use hooks like `useWallet`, `useTransactionStatus` for state management
- Build complex UIs through composition of simple, reusable components
- Define clear TypeScript interfaces for all component props

**React Best Practices:**

- Never use useReducer - use useState, custom hooks, or TanStack Query instead
- Don't put unnecessary things in state - derive values when possible
- Avoid prop drilling - use context, custom hooks, or component composition
- Be mindful of what causes re-renders
- Keep state as close to where it's used as possible
- Use useEffect sparingly, prefer data fetching in custom hooks
- Trust React 19's built-in optimizations without manual memoization

_Rationale: Separation of concerns improves testability and maintainability; React 19 eliminates manual optimization needs._

## IV. State Management

Application state must reflect current QF Network state through real-time synchronization.

**Sync Patterns:**

- Use TanStack Query for blockchain data caching with 30s stale time
- Implement proper query invalidation after transaction completion
- Subscribe to blockchain events using PAPI for real-time balance and status updates
- Handle connection failures gracefully with retry logic
- Implement proper cleanup to prevent memory leaks in subscriptions

_Rationale: Stale data in asset management can lead to failed transactions and poor user experience._

## V. Security Requirements

Private keys must never be stored in application state or localStorage.

**Security Practices:**

- Use a supported wallet extension injected signers exclusively for transaction signing
- Implement proper error handling with user-friendly messages
- Validate all user inputs before blockchain submission
- Use transaction lifecycle tracking for proper user feedback

_Rationale: Users must maintain full control over their private keys and understand all transaction consequences._

## Governance

This constitution supersedes all other development practices. All code reviews must verify compliance with these principles. Architecture decisions that deviate from these principles require explicit justification and documentation.

Amendments require documentation of impact, approval process, and migration plan. Version increments follow semantic versioning based on governance changes.

**Version**: 1.3.2 | **Ratified**: 2025-10-09 | **Last Amended**: 2025-10-09
