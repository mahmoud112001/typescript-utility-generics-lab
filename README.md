# TypeScript Lab 2: Advanced Types and Generics

This project demonstrates advanced TypeScript concepts including custom types, interfaces, utility types, generics, and function types through an e-commerce system implementation.

## Overview

The code implements a complete e-commerce type system with:

- **Product Management**: Products with categories, pricing, and inventory
- **Customer System**: Customer profiles with addresses and loyalty points
- **Order Processing**: Complete order lifecycle with discounts and shipping
- **Utility Types**: TypeScript built-in helpers like `Omit`, `Partial`, `Readonly`
- **Generics**: Reusable generic functions and interfaces
- **Function Types**: Typed function signatures for business logic

## Key Concepts Covered

### 1. Custom Types and Interfaces
- Union types for product categories
- Interface definitions for complex objects
- Optional properties with `?`

### 2. Utility Types
- `Omit<T, K>`: Remove properties from types
- `Partial<T>`: Make all properties optional
- `Readonly<T>`: Prevent property mutations
- Intersection types with `&`

### 3. Generics
- Generic functions with constraints (`extends`)
- Generic interfaces (`APIResponse<T>`)
- Type merging with generics

### 4. Advanced Features
- Enums for order status
- Readonly properties
- Function type definitions
- Intersection types for complex compositions

## How to Run

1. **Prerequisites**: Node.js and TypeScript installed
   ```bash
   npm install -g typescript
   ```

2. **Compile the TypeScript code**:
   ```bash
   tsc
   ```

3. **Run the compiled JavaScript**:
   ```bash
   node main.js
   ```

## File Structure

- `main.ts` - Main TypeScript source file with all type definitions and implementations
- `main.js` - Compiled JavaScript output
- `main.d.ts` - TypeScript declaration file
- `tsconfig.json` - TypeScript compiler configuration
- `README.md` - This documentation file

## Learning Objectives

This lab helps understand:
- How to design type-safe APIs
- Using TypeScript's type system for business logic
- Creating reusable generic utilities
- Implementing complex type relationships
- Best practices for TypeScript development