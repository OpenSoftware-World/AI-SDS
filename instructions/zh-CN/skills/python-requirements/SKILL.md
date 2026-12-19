---
name: python-requirements
description: >-
  当用户/开发者要求你在一个 Python 项目中管理依赖项，或要求你将这些依赖项记录到 requirements.txt
  文件中时，请使用此技能。例如，如果用户/开发者向你提出“将此项目中的依赖项记录到 requirements.txt 文件中。”、“检查这个 Python
  项目，并将依赖项整理成用户能够安装的状态。”之类的任务，请逐步阅读此技能中的指示并尽善尽美地应用，然后将 requirements.txt 文件放在项目根目录下。
---

# Python 项目中依赖管理需要知道的事

* requirements.txt 文件应位于项目的根目录。
* 记下项目中使用的依赖，并把开发者计算机上已安装的版本写入 requirements.txt 文件。（例如：以 Flask==0.3.0 的形式，写入开发者编写该项目时所安装的版本。）