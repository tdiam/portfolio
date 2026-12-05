---
title: EBCO Report Compiler
description: Tooling for collaborative report production
dateStart: Sep 2024
dateEnd: May 2026
tags:
  - node.js
  - zx
  - typst
image: /projects/ebco-report-compiler.png
links:
  - title: EBCO report
    url: https://ebco-beoc.org/reports
  - title: Source code
    upon_request: true
---

Tool for researchers to compile multiple Google Docs into a typeset PDF/HTML edition.

<!--more-->

Before this project, [EBCO](https://ebco-beoc.org) researchers collaborated in a single, large Google Doc. It
was difficult to coordinate and to keep the typesetting consistent.

Features:

* Splits the report into separate documents, making it easier for researchers to
work on their own sections and review those of others.
* Applies layout and formatting centrally, so contributors can focus on writing
the content.
* Tracks editorial progress and imports updated documents from Google Drive.
* Compiles the report in **PDF** and **HTML** formats.
* Publishes content to Drupal.

### Technical overview

* :md-tag{tag="Typst"} handles the report layout and PDF composition.
* :md-tag{tag="Node.js"} scripts, using :md-tag{tag="zx"},
automate importing, conversion, export, and progress reporting.
* Google Drive integration connects the source documents with the compilation
workflow.
