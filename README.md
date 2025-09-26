# Reflection Questions

Include your answers to the following questions in your submission, within the README.md file:

**How did event.preventDefault() help in handling form submission?**

The event.preventDefault() method plays a crucial role in handling form submission by stopping the browser's default action for the event.

The default action for a form submission event is for the browser to:

Collect the form data.

Submit the data to the URL specified in the form's action attribute (or the current page if none is specified).

Cause a full page reload or navigate to the new page resulting from the submission.

**What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?**

HTML5 as the First Line of Defense: You use HTML5 validation (required, type="email", maxlength) to provide instant, basic feedback to the user before the form is even submitted. This is faster and requires no JavaScript to load, catching common errors immediately.

JavaScript for Customization: You then use JavaScript to override the default HTML5 error messages and provide a more polished, branded, and accessible experience. For example, instead of a plain browser pop-up, you can display an error message exactly where you want it and apply custom styling.

**Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?**

I used localStorage to persist and retrieve the username by employing two primary methods: localStorage.setItem() for saving the data and localStorage.getItem() for retrieving it.


**Describe a challenge you faced in implementing the real-time validation and how you solved it.**

To make code work, I misused the function and it did not include required in HTML.

**How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?**

Telling the User what's wrong and detail of the action the user needed.