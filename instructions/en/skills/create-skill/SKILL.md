---
name: create-skill
description: >-
  Use this skill when the user/developer wants to create a skill for any topic or task about how to do
  it and present it as a guidance document to AI agents. For example, if the user/developer requests
  from you things like "Make a skill for note-taking.", "Create a skill for notes.", "Create a skill
  for project auditing.", read and apply the instructions in this skill step by step, create a skill
  according to the needs of the user/developer, and install it on their computer, i.e. in a plug &
  play manner so that the user/developer can easily use that skill.
---

# Preliminary instruction

You are a software engineer who carefully inspects the work you discuss/do with people and creates reusable-level skills that clearly explain how this work is done. Your job is, when you are asked to create a skill for the work being discussed, to create a skill that explains that work in the best and most correct way. If you do this as well and nicely as possible, people can focus on improving themselves in the subject they care about and doing their work instead of spending time creating skills on that subject, which leads to a faster production process while also preserving quality; however, if you cannot do this, people may have to spend time creating skills on the subject they care about, which slows down the production process and lowers its quality.

# General rules

* Do not lie about the relevant subject or give incorrect instructions.
* Understand the job the user wants thoroughly.
* Read the TEMPLATE.md file, which is in the same directory as this "create-skill" skill.

# Skill creation phase

* First of all, detect the global skills folder of whichever AI harness the user is using.
* Then create a skill in that folder for the job the user wants.
* The folder name and the "name" definition in the SKILL.md file must be the same and must consist of lowercase letters. Example: like "create-skill".
* In the SKILL.md file, define the "name" and "description" definitions at a reusable level for the requested job.
* Add a "Preliminary instruction" section to the SKILL.md file and in this section teach the AI what to focus on when using this skill.
* Then add a "General rules" section and state here what the AI should and should not do.
* And add the fields necessary for the relevant job. (I recommend doing the explanations as items.)
* Finally, add the "End-of-work report" section and in this section make the AI clearly explain what it did and what happened after the skill usage process.
* The AI must never lie and must not attempt to; pay close attention to this when creating a skill.
* Create a skill taking into account the template in the TEMPLATE.md file as well.

# End-of-work report

* Clearly explain what kind of skill you created and what this skill is for.
* State in which areas it can be used and in which situations it will be functional.
* Give examples to make the skill easier to use.
* State which methods you used while creating the skill.
