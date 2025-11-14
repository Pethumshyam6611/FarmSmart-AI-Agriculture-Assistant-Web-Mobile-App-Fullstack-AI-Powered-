# Contributing to FarmSmart

Thank you for your interest in contributing to FarmSmart! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

We are committed to providing a welcoming and inspiring community for all. Please be respectful and constructive in your interactions.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear, descriptive title
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Your environment (OS, Node version, etc.)

### Suggesting Features

Feature requests are welcome! Please provide:
- Clear description of the feature
- Use cases and benefits
- Any implementation ideas

### Pull Request Process

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clean, maintainable code
   - Follow existing code style
   - Add tests if applicable
   - Update documentation

4. **Commit your changes**
   ```bash
   git commit -m "Add: brief description of changes"
   ```
   Use conventional commits:
   - `Add:` for new features
   - `Fix:` for bug fixes
   - `Update:` for updates to existing features
   - `Docs:` for documentation changes

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Provide a clear description
   - Reference any related issues
   - Request review from maintainers

## Development Setup

See [README.md](README.md) for detailed setup instructions.

## Coding Standards

### TypeScript
- Use TypeScript for all new code
- Define proper types/interfaces
- Avoid `any` type when possible

### React Components
- Use functional components with hooks
- Keep components small and focused
- Use meaningful component and prop names

### Backend
- Follow REST API conventions
- Handle errors properly
- Add proper validation

### Styling
- Use Tailwind CSS utilities
- Follow the design system
- Keep responsive design in mind

### Testing
- Write unit tests for utilities
- Write integration tests for APIs
- Ensure tests pass before submitting PR

## Questions?

Feel free to reach out to the maintainers or open a discussion issue.

Thank you for contributing to FarmSmart! 🌾
