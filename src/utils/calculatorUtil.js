// Safe calculation function that handles basic arithmetic
export function calculateExpression(expression) {
  // Remove whitespace and validate characters
  const sanitized = expression.replace(/\s+/g, '');
  if (!/^[0-9+\-*/().]+$/.test(sanitized)) {
    throw new Error('Invalid characters in expression');
  }

  // Split the expression into tokens
  const tokens = sanitized.match(/([0-9.]+|[+\-*/()])/g) || [];
  
  try {
    // Use Function instead of eval for a more controlled environment
    // Build the expression string and evaluate in a restricted Function
    const exprString = '"use strict";return (' + tokens.join('') + ')';
    const result = Function(exprString)();

    // Check if result is valid
    if (!Number.isFinite(result)) {
      throw new Error('Invalid result');
    }

    // Format the result
    return Number(result.toFixed(4));
  } catch {
    throw new Error('Invalid calculation');
  }
}

// Function to format the calculation response
export function formatCalculation(expression, result) {
  return `📝 Calculation:
Expression: ${expression}
Result: ${result}

You can perform:
• Basic arithmetic (+, -, *, /)
• Decimal numbers
• Parentheses for grouping
Example: /calc (2 + 3) * 4`;
}