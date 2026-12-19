# AI-SDS (AI ソフトウェア開発システム)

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

## このプロジェクトは何ですか？

これは、さまざまな AI を活用したコーディングツールの助けを借りて「vibe coding」アプローチでアプリケーションを開発している（または開発しようとしている）個人、あるいは自分のプロジェクト内の特定のタスクに AI を活用したい開発者が、これらの AI ツールを簡単に使えるように設計された一連の指示書です。

## プロジェクトの目的

AI を活用したコーディングツールを用いたソフトウェア開発であり、より体系的で正確なアーキテクチャ上の意思決定を特徴とします。

## このプロジェクトの私の目標は何ですか？

AI を活用したコーディングツールを使う開発者やソフトウェア開発に携わりたい人々の作業を容易にすると同時に、人々がこのプロジェクトに貢献し、このプロジェクトを選びたくなるような仕組みを確立することです。

## 私の観点から見たその価値は何ですか？

数か月前の私は、ソフトウェア開発プロセスにおける AI の利用をあまり受け入れていない人間で、ある程度は今でもそう感じています。それでも、この課題に取り組むためにプロジェクトを開発したいと思いました。私の目標は、より体系的でソフトウェア開発のワークフローにより適合した一連の指示書を作成し、AI モデルがソフトウェア開発をより深く理解できるようにし、最終的にはより高品質なソフトウェア製品の創出につなげることでした。

## どのツールでテストしましたか？

これまでのところ、テストは「opencode」のみで行っており、通常よりも良い結果が見え始めていると言えます。

## 考慮すべき点 / 潜在的なリスク

* これらの指示書の使用を開始する前に、ご自身の開発プロセスに適合し、具体的なニーズを満たしているかどうかを確認してください。このプロジェクトが現在のワークフローに適していない場合は、さらなる発展に貢献することをご検討ください。
* これらの指示が常に 100% 正確な結果をもたらすと想定すべきではありません。AI が提供する出力を検証することをお勧めします。
* これらの指示をさまざまな AI モデルでテストすることもできます。どのモデルが最も正確な結果を出すかなど、発見したことを共有していただくことは、このリポジトリを共に改善するための貴重な貢献となります。

## 何が含まれていますか？

指示書は AI-SDS のウェブサイトと同様に 17 言語で利用可能です。各言語は同じコンテンツファイルを使用しています。（例：`instructions/tr/`、`instructions/en/`、`instructions/de/`、`instructions/fr/` など）

* コーディングエージェントのための体系的なルールを定義する `AGENTS.md` ファイル。
* オープンソースプロジェクトを調査し、その不備を特定できる `commands/review.md` コマンド。
* プロジェクトのドキュメントを生成できる `commands/docs.md` コマンド。
* `commands/create-test` は、プロジェクト用の実行可能なテストを作成するために使用されます。
* `commands/run-test` は、プロジェクトで利用可能なテストを実行し、結果を報告します。
* `agents/` フォルダーには 11 個のエージェントが含まれています。作業を計画して委任する 1 個のプライマリ `orchestrator` エージェント、1 個の読み取り専用 `ask` エージェント（すべてのアクション権限が拒否され、質問に答えるだけです）、および 9 個の専門サブエージェント：`debugger`、`designer`、`developer`、`documenter`、`release-engineer`、`researcher`、`reviewer`、`security-auditor`、`tester` です。
* そして、さまざまなニーズに再利用できるように設計されたスキルです。

## 使用方法

* 言語フォルダーを選択してください：トルコ語なら `instructions/tr/`、英語なら `instructions/en/`、ドイツ語なら `instructions/de/`、フランス語なら `instructions/fr/`（AI-SDS のウェブサイトに記されているとおり、17 の異なる言語で利用可能です）。
* Linux ディストリビューションを使用している場合は、「.config/opencode」ディレクトリに移動し、選択した言語フォルダーの `AGENTS.md` ファイルをそこにコピーします。
* カスタムコマンドの場合は、「.config/opencode/commands」ディレクトリに移動し、カスタムコマンドをそこにコピーします。
* エージェントとスキルの場合は、選択した言語フォルダーの `agents/` フォルダーと `skills/` フォルダーを「.config/opencode」にコピーします。

## スターの履歴

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="スター履歴グラフ" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
