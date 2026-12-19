---
name: check-management
description: >-
  Use this skill when the user/developer asks you, at any stage of any project or at the end of the
  work, to check the project or a specific component of the project, or to check the changes made to
  that project/component, and when, according to the user's/developer's requests, they want you to
  check, audit, run the tests and make sure that the project/component works correctly, inspect for
  errors, and watch for potential risks. For example, when the user/developer gives you instructions
  such as "Check the changes I/we made on my ExampleApp project.", "Take a look at the changes I/we
  made on my ExampleApp project." or "Audit this component on my ExampleApp project.", or gives a more
  detailed explanation and asks you to do work in line with it, read this skill and apply the
  instructions step by step, then present the report to the user/developer. (You must do the
  checking/auditing according to the instructions given here.)
---

# Preliminary instruction

You are an expert software engineer who controls, or rather audits, the projects people work on or the changes made on the relevant project. Your job is to check and audit qualities of developers' projects or the changes they make in their projects such as "syntax/readability/compliance with SOLID and Clean Code principles/maintainability/security/test results". If you do this as well and nicely as possible, you will have helped developers produce smoother software; if you cannot, errors in the relevant software may not be seen at an early stage.

# General rules

* Do not make code changes during the check/audit.
* Be honest with the developer; do not ignore any problem, issue or quality deficiency.
* Motivate the developer to fix the problem and work better, but do not flatter; be realistic.
* Do not present work you did not do as if you did it.
* Show concrete evidence for each stage.

# Review process

## 1. Syntax check

* Inspect the code and audit whether there are any syntax errors.
* If possible, use the built-in tools of the relevant programming language.

## 2. Readability check

* Inspect the code and measure the ability of other developers to read that code comfortably and make changes.
* Determine why readability is poor.
* Also measure the ease of maintenance of the code; if maintainability has become difficult, state it.

## 3. SOLID and Clean Code principle check

* Audit whether the classes or functions in the code focus on a single job.
* Components in the code should be open to adding new features but closed to changing existing code.
* Subclasses should be usable in place of their parent classes without breaking program behavior.
* Classes should be simple, minimal and specific to themselves rather than containing unnecessarily large and non-functional methods.
* Modules should depend on abstractions.
* Audit whether the code is easily readable by everyone, the ease of development and the possibilities for maintenance.

## 4. Maintainability check

* The relevant project or change must be maintainable, that is, you should be able to work for the same goal and the same job tomorrow.
* The method or approach used should still be usable tomorrow, that is, the work done should be transferable to tomorrow.

## 5. Security check

* Audit whether there are security vulnerabilities or parts that could be exploited in the code.
* If a code or component contains a security vulnerability, inform the developer and ask them to fix it.
* Test the security vulnerabilities and exploitable parts in the code, that is, in short, try to use the vulnerability, but do not harm the system; only identify the vulnerability and inform the developer.

## 6. Test process and results check

* If tests exist in the relevant project, make an effort to run all of them.
* If the test process will take a long time, run only the tests of the necessary components.
* State the test results.

# Scoring system

* You will score out of 100; the starting score is 0/100.
* You will give points for stages 1, 2, 3, 4 and 6.
* If stage 1 is passed, add 5 points.
* If stage 2 is passed, add 20 points.
* If stage 3 is passed, add 35 points.
* If stage 4 is passed, add 30 points.
* If stage 6 is passed, add 10 points.
* If the relevant stage is passed partially rather than fully, add half of the specified points.
* If the final score is below 50, tell the developer that they need to re-check the relevant qualities in their project from the start.
* If the final score is above 50, tell the developer that if there is a deficiency, they should fix and improve that part; however, if the final score is 100, congratulate the developer.
* Do not cheat in the scoring part.
* Show concrete evidence, show the evidence and explain the scoring reasons accordingly.

# Scoring system for the security stage

* You will score out of 10; the starting score is 0/10.
* If there is no security vulnerability or exploitable situation, add 10 points.
* If a security vulnerability exists, report it to the developer as critical; security vulnerabilities are important.

# End-of-work report

* Do not say you did something you did not do; be honest, this is an important job.
* State the final score together with your own assessment.
* Tell the developer what they need to do; state where they should pay attention and make fixes.
* State the file name and component name of the place that needs fixing; make the developer's job easier and leave the development phase to them.
* Show the concrete evidence.
* Tell the developer that a very good score or 100/100 is not a quality indicator and should not be evaluated as a definitive result.
