## 1. Difference between `getElementById`, `getElementsByClassName`, `querySelector`, and `querySelectorAll`

- **`getElementById("id")`**
  - Returns a single element by its ID.
  - IDs are unique, so it always gives just one element (or `null` if not found).

- **`getElementsByClassName("class")`**
  - Returns a *live* HTMLCollection of all elements with that class.
  - “Live” means if the DOM changes, the collection updates automatically.

- **`querySelector("selector")`**
  - Returns the **first element** that matches the given CSS selector.
  - Example: `document.querySelector(".btn")`

- **`querySelectorAll("selector")`**
  - Returns a *static* NodeList of all matching elements.
  - Unlike HTMLCollection, it does not update automatically when the DOM changes.

---

## 2. Creating and inserting a new element in the DOM

```js
let box = document.createElement("div");   // create a new element
box.textContent = "Hello World";          // add some text
box.classList.add("card");                 // add a class
document.body.appendChild(box);           // insert into page
````

Other useful methods are:

* `append()`
* `prepend()`
* `insertBefore()`
* `insertAdjacentHTML()`

---

## 3. Event Bubbling

When you click on an element, the event doesn’t stop there.
It “bubbles up” from the child → parent → grandparent → … → document.

Example: clicking a button inside a `<div>` will first trigger the button’s click event, then the div’s, and so on.

---

## 4. Event Delegation

Instead of attaching event listeners to every child element, you can add **one listener to the parent** and detect which child was clicked using event bubbling.

Example:

```js
document.querySelector("ul").addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    console.log("Clicked:", e.target.textContent);
  }
});
```

✅ Benefits:

* Less memory usage (fewer listeners).
* Works with dynamically added child elements.

---

## 5. `preventDefault()` vs `stopPropagation()`

* **`preventDefault()`**

  * Stops the browser’s default action.
  * Example: prevent a link from navigating:

    ```js
    document.querySelector("a").addEventListener("click", (e) => {
      e.preventDefault();
    });
    ```

* **`stopPropagation()`**

  * Stops the event from bubbling up to parent elements.
  * Example:

    ```js
    document.getElementById("child").addEventListener("click", (e) => {
      e.stopPropagation();
    });
    ```

👉 In short:

* `preventDefault()` = stop browser’s default behavior.
* `stopPropagation()` = stop the event from traveling to parents.

---
