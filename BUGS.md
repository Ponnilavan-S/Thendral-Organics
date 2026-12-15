# BUGS.md – Task 4

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|---|---|---|---|---|
| 1 | addToCart | Existing-item lookup behaves incorrectly and can overwrite an ID. | `item.id = product.id` assigns instead of compares. | Use `item.id === product.id`. | Fill in your actual duplicate-product test and observation. |
| 2 | addToCart | Existing product quantity does not increase. | `existing.qty + 1` does not store the result. | Use `existing.qty += 1`. | Fill in your actual test and observation. |
| 3 | removeFromCart | Removing one product can remove it and all following products. | `cart.splice(index)` has no delete count. | Use `cart.splice(index, 1)`. | Fill in your actual multi-item removal test. |
| 4 | removeFromCart | Removing an unknown ID can remove the last product. | `findIndex()` returns `-1`; `splice(-1)` removes the last item. | Check `index !== -1` before splice. | Fill in your actual `removeFromCart("P99")` test. |
| 5 | getCartTotal | Total becomes invalid and Console can show an error. | Loop condition `i <= cart.length` reads beyond the last item. | Use `i < cart.length`. | Fill in your actual Console observation. |
| 6 | renderCart | Header counts product types rather than total units. | `cart.length` counts entries, not summed quantities. | Sum each item's `qty`. | Fill in your actual repeated-item test. |

Required verification: add P01 twice, P04 once and P07 once → `Cart: 4 items | ₹650.00`; remove P04 → `Cart: 3 items | ₹330.00`; remove P99 → no change. No red Console errors.