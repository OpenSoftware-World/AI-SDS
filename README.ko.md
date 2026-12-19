# AI-SDS (AI 소프트웨어 개발 시스템)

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

## 이 프로젝트는 무엇인가요?

이것은 다양한 AI 기반 코딩 도구의 도움을 받아 "vibe coding" 접근 방식으로 애플리케이션을 개발하거나(또는 개발하려는) 개인, 또는 자신의 프로젝트 내 특정 작업에 AI를 활용하려는 개발자가 이러한 AI 도구를 쉽게 사용할 수 있도록 설계된 일련의 지침입니다.

## 프로젝트의 목적

AI 기반 코딩 도구를 사용한 소프트웨어 개발이며, 보다 체계적이고 정확한 아키텍처 결정을 특징으로 합니다.

## 이 프로젝트의 나의 목표는 무엇인가요?

AI 기반 코딩 도구를 사용하여 소프트웨어 개발에 참여하려는 개발자와 개인의 작업을 용이하게 하면서, 동시에 사람들이 이 프로젝트에 기여하고 이 프로젝트를 선택하도록 장려하는 시스템을 구축하는 것입니다.

## 내 관점에서의 가치는 무엇인가요?

몇 달 전 저는 소프트웨어 개발 프로세스에서 AI 사용을 별로 받아들이지 않던 사람이었고, 어느 정도는 지금도 그렇게 느끼고 있습니다. 그럼에도 불구하고 저는 이 과제를 해결하기 위해 프로젝트를 개발하고 싶었습니다. 제 목표는 보다 체계적이고 소프트웨어 개발 워크플로에 더 잘 부합하는 일련의 지침을 만들어 AI 모델이 소프트웨어 개발을 더 깊이 이해하도록 돕고, 궁극적으로 더 높은 품질의 소프트웨어 제품을 창출하는 것이었습니다.

## 어떤 도구로 테스트했나요?

지금까지는 "opencode"에서만 테스트를 수행했으며 평소보다 더 나은 결과를 보기 시작했다고 말할 수 있습니다.

## 고려할 점 / 잠재적 위험

* 이 지침 세트를 사용하기 전에 자신의 개발 프로세스와 부합하고 특정 요구 사항을 충족하는지 확인하세요. 이 프로젝트가 현재 워크플로에 적합하지 않다면 추가 개발에 기여하는 것을 고려해 볼 수 있습니다.
* 이 지침이 항상 100% 정확한 결과를 제공한다고 가정해서는 안 됩니다. AI가 제공하는 출력을 검증할 것을 권장합니다.
* 다양한 AI 모델에서 이 지침을 테스트해 볼 수도 있습니다. 특히 어떤 모델이 가장 정확한 결과를 생성하는지에 대한 발견을 공유하는 것은 이 저장소를 함께 개선하는 데 귀중한 기여가 될 것입니다.

## 무엇을 포함하나요?

지침 세트는 AI-SDS 웹사이트와 마찬가지로 17개 언어로 제공됩니다. 각 언어는 동일한 콘텐츠 파일을 사용합니다. (예: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/` 등)

* 코딩 에이전트를 위한 체계적인 규칙을 정의하는 `AGENTS.md` 파일.
* 오픈 소스 프로젝트를 검토하고 부족한 점을 식별할 수 있는 `commands/review.md` 명령.
* 프로젝트에 대한 문서를 생성할 수 있는 `commands/docs.md` 명령.
* `commands/create-test`는 프로젝트를 위한 실행 가능한 테스트를 만드는 데 사용됩니다.
* `commands/run-test`는 프로젝트에서 사용 가능한 테스트를 실행하고 결과를 보고합니다.
* `agents/` 폴더에는 열한 개의 에이전트가 포함되어 있습니다. 작업을 계획하고 위임하는 하나의 기본 `orchestrator` 에이전트, 하나의 읽기 전용 `ask` 에이전트(모든 작업 권한이 거부되며 질문에만 답변), 그리고 아홉 개의 전문 하위 에이전트: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor`, `tester`입니다.
* 그리고 다양한 요구에 재사용할 수 있도록 설계된 스킬.

## 어떻게 사용하나요?

* 언어 폴더를 선택하세요: 터키어는 `instructions/tr/`, 영어는 `instructions/en/`, 독일어는 `instructions/de/`, 프랑스어는 `instructions/fr/` (AI-SDS 웹사이트에 명시된 대로 17개 언어로 제공됩니다).
* Linux 배포판을 사용하는 경우 ".config/opencode" 디렉터리로 이동하여 선택한 언어 폴더의 `AGENTS.md` 파일을 그곳에 복사하세요.
* 사용자 지정 명령의 경우 ".config/opencode/commands" 디렉터리로 이동하여 사용자 지정 명령을 그곳에 복사하세요.
* 에이전트와 스킬의 경우 선택한 언어 폴더의 `agents/` 및 `skills/` 폴더를 ".config/opencode"로 복사하세요.

## 스타 히스토리

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="스타 히스토리 차트" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
