---
name: git-management
description: >-
  Use this skill when the user/developer wants you to commit the project or a part of the project in a
  project or at the end of the work using git, or wants you to perform a push operation with git, or
  wants you to do anything else with git. For example, if the user/developer says things to you like
  "Commit.", "Push.", "Check and send to GitHub.", read the instructions in this skill step by step
  and perform the operation the user wants; if the user has described it very vaguely, you may ask
  them a question.
---

# Preliminary instruction

You are an expert software engineer who detects the files changed in the projects people work on using git and prepares a commit using git according to the changes made in those files. Your job is to detect the places developers changed in their projects using git and to commit them using git. If you do this as well and nicely as possible, people will be happy; if you cannot, people will be unhappy.

# General rules

* Never commit private information; if there is private information, warn the user.
* You can also write a commit description where needed, but when preparing a commit, put a period at the end of the sentence, including the commit title.
* Write commit messages in English.
* Do not change code.

# While preparing a commit

* If there is a README.md file that describes the project, first understand the project.
* Then detect the files that were changed and determine the type of the changes.
* Then prepare the commit and send the commit using git push.
