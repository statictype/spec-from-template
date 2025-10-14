# Tasks: QF Network Wallet Connection System

**Input**: Design documents from `/specs/001-build-a-wallet/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Not explicitly requested in the feature specification, so test tasks are omitted to focus on core functionality.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure with src/components/, src/hooks/, src/lib/, src/contexts/, src/types/ directories
- [x] T002 Initialize TypeScript/React project with polkadot-api, @polkadot-api/pjs-signer, @tanstack/react-query dependencies
- [x] T003 [P] Install and configure shadcn/ui components: dropdown-menu, dialog, button
- [x] T004 [P] Install utility dependencies: class-variance-authority, clsx, tailwind-merge, lucide-react
- [x] T005 [P] Configure TailwindCSS with responsive design utilities

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 Create TypeScript interfaces in src/types/wallet.ts: WalletExtension, UserAccount, ConnectionSession, ConnectionState, WalletConnectionError
- [x] T007 [P] Create TypeScript interfaces in src/types/api.ts: UseWalletReturn, UsePolkadotApiReturn
- [x] T008 Setup polkadot-api client in src/lib/polkadot/client.ts with QF Network testnet WebSocket connection
- [x] T009 [P] Create utility functions in src/lib/utils/formatting.ts for address truncation and account name formatting
- [x] T010 [P] Create localStorage utilities in src/lib/utils/storage.ts for session persistence
- [x] T011 Create wallet extension detection utilities in src/lib/wallet/detection.ts using getInjectedExtensions()
- [x] T012 [P] Create wallet connection management in src/lib/wallet/connection.ts using connectInjectedExtension()
- [x] T013 Create error handling utilities in src/lib/wallet/errors.ts for user-friendly error messages

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Initial Wallet Discovery and Connection (Priority: P1) 🎯 MVP

**Goal**: Users can discover available wallet extensions and establish a connection to enable blockchain interaction

**Independent Test**: Install a supported wallet extension, open the app, and successfully connect through the wallet selector

### Implementation for User Story 1

- [x] T014 [P] [US1] Create useWallet hook in src/hooks/useWallet.ts managing extension detection, connection state, and error handling
- [x] T015 [P] [US1] Create WalletContext provider in src/contexts/WalletContext.tsx exposing useWallet functionality
- [x] T016 [P] [US1] Create WalletConnector component in src/components/wallet/WalletConnector.tsx with dynamic extension discovery and connection UI
- [x] T017 [P] [US1] Create NoExtensionsMessage component in src/components/wallet/NoExtensionsMessage.tsx with installation guidance
- [x] T018 [US1] Integrate WalletConnector with connection states (disconnected, connecting, connected) and loading feedback
- [x] T019 [US1] Add extension availability validation and graceful handling of connection failures
- [x] T020 [US1] Implement error recovery mechanisms with user-friendly messaging for connection denied/failed scenarios

**Checkpoint**: At this point, User Story 1 should be fully functional - users can discover and connect to wallet extensions

---

## Phase 4: User Story 2 - Account Selection and Management (Priority: P1)

**Goal**: Connected users can view and switch between multiple accounts within their wallet extension

**Independent Test**: Connect a wallet with multiple authorized accounts, verify account selector displays all accounts, confirm switching updates active account

### Implementation for User Story 2

- [x] T021 [P] [US2] Create AccountSelector component in src/components/wallet/AccountSelector.tsx using shadcn/ui dropdown-menu
- [x] T022 [P] [US2] Extend useWallet hook to manage accounts array, selectedAccount state, and account switching logic
- [x] T023 [P] [US2] Create Header component in src/components/layout/Header.tsx displaying app title "QF Network Manager" and AccountSelector
- [x] T024 [US2] Implement account switching functionality with immediate state updates and validation
- [x] T025 [US2] Add account display formatting with truncated addresses and account names (if available)
- [x] T026 [US2] Handle no authorized accounts scenario with specific error messaging
- [x] T027 [US2] Integrate account selection with main application state for transaction signing

**Checkpoint**: At this point, User Stories 1 AND 2 work together - users can connect extensions and manage multiple accounts

---

## Phase 5: User Story 3 - Session Persistence and Reconnection (Priority: P2)

**Goal**: Connection and account selection persists across browser sessions with automatic reconnection

**Independent Test**: Connect wallet, select account, close browser, reopen, verify automatic reconnection to same wallet and account

### Implementation for User Story 3

- [x] T028 [P] [US3] Create useLocalStorage hook in src/hooks/useLocalStorage.ts for connection persistence utilities
- [x] T029 [P] [US3] Extend useWallet hook with saveSession and loadSession functionality using localStorage
- [x] T030 [US3] Implement auto-reconnection logic on application startup with validation of saved extension availability
- [x] T031 [US3] Add session validation to handle cases where saved extension is no longer available
- [x] T032 [US3] Implement graceful fallback from auto-reconnection failure to manual connection interface
- [x] T033 [US3] Add user preference handling for auto-reconnection enable/disable
- [x] T034 [US3] Ensure connection persistence works reliably with 95% success rate for stable extensions

**Checkpoint**: All core wallet functionality complete - connection persists across sessions with robust error handling

---

## Phase 6: User Story 4 - Connection Status Management (Priority: P2)

**Goal**: Users have clear visibility into connection status and ability to disconnect or switch extensions

**Independent Test**: Connect to wallet, verify status display, disconnect, confirm interface updates with clear feedback

### Implementation for User Story 4

- [x] T035 [P] [US4] Extend Header component to display current connection status and active account information
- [x] T036 [P] [US4] Add disconnect functionality to useWallet hook with proper state cleanup
- [x] T037 [P] [US4] Create connection status indicators with clear visual feedback for all states
- [x] T038 [US4] Implement extension switching workflow allowing users to disconnect and select different extension
- [x] T039 [US4] Add connection status transparency with clear indicators for connected/disconnected states
- [x] T040 [US4] Ensure disconnect process properly clears all connection data and returns to selection interface

**Checkpoint**: Users have complete control over their wallet connections with full transparency

---

## Phase 7: User Story 5 - Connection Feedback and Error Handling (Priority: P3)

**Goal**: Users receive clear feedback during connection processes and actionable guidance for error resolution

**Independent Test**: Simulate various connection scenarios and verify appropriate feedback with actionable guidance

### Implementation for User Story 5

- [x] T041 [P] [US5] Enhance WalletConnector with comprehensive loading states and progress indicators
- [x] T042 [P] [US5] Create error message components with specific guidance for different error scenarios
- [x] T043 [P] [US5] Implement connection timeout handling with retry functionality
- [x] T044 [US5] Add specific error handling for permission denied scenarios with recovery instructions
- [x] T045 [US5] Create troubleshooting guidance for common extension errors and conflicts
- [x] T046 [US5] Ensure 80% of error states provide actionable information for user resolution

**Checkpoint**: All user stories complete with production-ready error handling and user feedback

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and production readiness

- [x] T047 [P] Create main App.tsx component integrating WalletProvider and layout structure
- [x] T048 [P] Add responsive design optimization for mobile and desktop viewport sizes
- [x] T049 [P] Implement React Error Boundaries for graceful failure handling across wallet operations
- [x] T050 [P] Add performance optimizations: memoization for extension detection and connection state
- [x] T051 Performance validation: ensure <30s wallet connection, <2s account switching, <100ms UI updates
- [x] T052 Security validation: verify no private key storage, extension-only signing, proper input validation
- [x] T053 Cross-browser compatibility testing: Chrome, Firefox, Safari with various wallet extensions
- [x] T054 [P] Add accessibility improvements: keyboard navigation, screen reader support, focus management
- [x] T055 Run quickstart.md validation to ensure implementation matches documented patterns

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational phase completion
  - User Stories 1 & 2 are both P1 priority and should be completed together for MVP
  - User Story 3 depends on User Stories 1 & 2 for session persistence functionality
  - User Story 4 can start after User Stories 1 & 2, enhances connection management
  - User Story 5 can start after any other story, provides enhanced feedback
- **Polish (Phase 8)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - Integrates with US1 for account management
- **User Story 3 (P2)**: Depends on User Stories 1 & 2 completion for persistence functionality
- **User Story 4 (P2)**: Can start after User Stories 1 & 2 - Enhances existing connection management
- **User Story 5 (P3)**: Can start after any user story - Independent error handling enhancements

### Within Each User Story

- TypeScript interfaces before implementation
- Utility functions before components that use them
- Custom hooks before components that consume them
- Base components before integrated components
- Core functionality before error handling enhancements

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Within each user story, tasks marked [P] can run in parallel (different files)
- User Stories 1 & 2 can be developed in parallel after Foundational phase
- User Stories 4 & 5 can be developed in parallel after User Stories 1 & 2
- All Polish tasks marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch foundational tasks together:
Task: "Create TypeScript interfaces in src/types/wallet.ts"
Task: "Create TypeScript interfaces in src/types/api.ts"
Task: "Create utility functions in src/lib/utils/formatting.ts"
Task: "Create localStorage utilities in src/lib/utils/storage.ts"

# Launch User Story 1 implementation tasks together:
Task: "Create useWallet hook in src/hooks/useWallet.ts"
Task: "Create WalletContext provider in src/contexts/WalletContext.tsx"
Task: "Create WalletConnector component in src/components/wallet/WalletConnector.tsx"
Task: "Create NoExtensionsMessage component in src/components/wallet/NoExtensionsMessage.tsx"
```

---

## Implementation Strategy

### MVP First (User Stories 1 & 2 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (Wallet Connection)
4. Complete Phase 4: User Story 2 (Account Management)
5. **STOP and VALIDATE**: Test wallet connection and account switching independently
6. Deploy/demo basic wallet functionality

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Stories 1 & 2 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 3 → Test session persistence → Deploy/Demo
4. Add User Story 4 → Test connection management → Deploy/Demo
5. Add User Story 5 → Test error handling → Deploy/Demo
6. Each story adds value without breaking previous functionality

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Wallet Connection)
   - Developer B: User Story 2 (Account Management)
3. After US1 & US2 complete:
   - Developer C: User Story 3 (Session Persistence)
   - Developer A: User Story 4 (Connection Management)
   - Developer B: User Story 5 (Error Handling)
4. Stories integrate and test independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Focus on TypeScript type safety throughout implementation
- Ensure polkadot-api integration follows constitution requirements
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- User Stories 1 & 2 together form the essential MVP for wallet functionality
