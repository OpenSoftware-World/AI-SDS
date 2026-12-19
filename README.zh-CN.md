# AI-SDS（AI 软件开发系统）

[English](README.md) |
[Türkçe](README.tr.md) |
[Deutsch](README.de.md) |
[Español](README.es.md) |
[Français](README.fr.md) |
[Italiano](README.it.md) |
[Svenska](README.sv.md) |
[Nederlands](README.nl.md) |
[Dansk](README.da.md) |
[Suomi](README.fi.md) |
[Gaeilge](README.ga.md) |
[Norsk bokmål](README.nb.md) |
[Português](README.pt.md) |
[Português (Brasil)](README.pt-BR.md) |
[日本語](README.ja.md) |
[한국어](README.ko.md) |
[简体中文](README.zh-CN.md)

## 这个项目是什么？

这是一套指令集，旨在帮助个人——无论他们是借助各种 AI 驱动的编程工具，使用“vibe coding”方法开发（或打算开发）应用程序，还是希望在自己的项目中利用 AI 完成特定任务的开发者——轻松使用这些 AI 工具。

## 项目的目的

使用 AI 驱动的编程工具进行软件开发，以更系统化、更准确的架构决策为特征。

## 我对这个项目的目标是什么？

为开发者以及希望使用 AI 驱动的编程工具参与软件开发的人士简化工作，同时建立一个鼓励人们为该项目的未来发展做出贡献并选择该项目的体系。

## 从我的角度来看它的价值是什么？

几个月前，我是一个并不真正接受在软件开发流程中使用 AI 的人，在某种程度上我现在仍然有这种感觉。尽管如此，我还是想开发一个项目来应对这一挑战。我的目标是创建更系统化、更契合软件开发工作流程的指令集，帮助 AI 模型更深入地理解软件开发，并最终创造出更高质量的软件产品。

## 我在哪些工具上进行了测试？

可以说，到目前为止，我只在“opencode”上进行了测试，并且已经开始看到比往常更好的结果。

## 需要注意的事项 / 潜在风险

* 在开始使用这些指令集之前，请确认它们是否符合您自己的开发流程并满足您的特定需求。如果该项目目前不适合您的工作流程，您可以考虑为其进一步发展做出贡献。
* 您不应假设这些指令总能产生 100% 准确的结果；我建议您验证 AI 提供的输出。
* 您也可以在不同的 AI 模型上测试这些指令。分享您的发现，特别是哪些模型能产生最准确的结果，将是共同改进此仓库的宝贵贡献。

## 它包含什么？

指令集提供 17 种语言版本，与 AI-SDS 网站上一致。每种语言使用相同的内容文件。（例如：`instructions/tr/`、`instructions/en/`、`instructions/de/`、`instructions/fr/` 等。）

* `AGENTS.md` 文件，为编程代理定义了系统化的规则。
* `commands/review.md` 命令，允许您检查开源项目并找出其不足之处。
* `commands/docs.md` 命令，使您能够为项目生成文档。
* `commands/create-test` 用于为您的项目创建可执行的测试。
* `commands/run-test` 执行您项目可用的测试并报告结果。
* `agents/` 文件夹包含十一个代理：一个负责规划工作并分配任务的主 `orchestrator` 代理，一个只读的 `ask` 代理（拒绝所有操作权限，只回答问题），以及九个专业子代理：`debugger`、`designer`、`developer`、`documenter`、`release-engineer`、`researcher`、`reviewer`、`security-auditor` 和 `tester`。
* 以及旨在可复用于各种需求的技能。

## 如何使用？

* 选择您的语言文件夹：土耳其语使用 `instructions/tr/`，英语使用 `instructions/en/`，德语使用 `instructions/de/`，法语使用 `instructions/fr/`（如 AI-SDS 网站上所述，提供 17 种不同语言）。
* 如果您使用 Linux 发行版，请进入“.config/opencode”目录，并将所选语言文件夹中的 `AGENTS.md` 文件复制到那里。
* 对于自定义命令，请进入“.config/opencode/commands”目录，并将您的自定义命令复制到那里。
* 对于代理和技能，请将所选语言文件夹中的 `agents/` 和 `skills/` 文件夹复制到“.config/opencode”。

## 星标历史

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="星标历史图表" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
