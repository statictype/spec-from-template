# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + TypeScript + Vite template with minimal setup. It includes React 19, TypeScript, Vite for development, and ESLint for code quality. The React Compiler is enabled for optimization.

## Commands

### Development
- `pnpm dev` - Start development server with hot module replacement
- `pnpm preview` - Preview the production build locally

### Build & Quality
- `pnpm build` - Build for production (runs TypeScript compilation then Vite build)
- `pnpm lint` - Run ESLint on all files

### Package Management
Uses `pnpm` as the package manager (version 10.15.1+). Always use `pnpm` instead of `npm` or `yarn`.

## Architecture

### File Structure
- `src/main.tsx` - Application entry point with React root rendering
- `src/App.tsx` - Main application component
- `src/App.css` & `src/index.css` - Styling files
- `public/` - Static assets
- `dist/` - Build output (ignored by ESLint)

### Key Technologies
- **React 19** with StrictMode enabled
- **TypeScript** with composite project structure (references tsconfig.app.json and tsconfig.node.json)
- **Vite** for development and build tooling
- **React Compiler** via babel-plugin-react-compiler for optimization
- **ESLint** with TypeScript-aware rules, React Hooks rules, and React Refresh support

### TypeScript Configuration
Uses a composite TypeScript setup:
- `tsconfig.json` - Root config with project references
- `tsconfig.app.json` - Application code configuration
- `tsconfig.node.json` - Node.js/Vite tooling configuration

### ESLint Configuration
Uses modern flat config format with:
- TypeScript recommended and stylistic rules
- React Hooks latest rules
- React Refresh rules for Vite
- Browser globals
- Ignores `dist/` directory
