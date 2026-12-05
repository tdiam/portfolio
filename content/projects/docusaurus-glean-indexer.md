---
title: Docusaurus Glean Indexer
description: Internal tool to index docs
dateStart: Oct 2024
dateEnd: Oct 2024
image: /projects/docusaurus-glean-indexer.png
tags:
  - python
  - js
  - docker
  - poetry
  - squarespace
---

Ingests pages from a Docusaurus documentation site into Glean to make them searchable.

<!--more-->

A common complaint my team was receiving was that our documentation was not connected to the internal workplace search tool ([Glean](https://glean.com/)) and was not showing up in search results.

Our documentation was running on [Docusaurus](https://docusaurus.io) so that we could use interactive code examples.

Myself and a colleague took it upon ourselves to build a proof-of-concept for a custom indexer within a week and present it. The project was a success and we were glad to have another team using Docusaurus be our first adopter soon after.

### Technical overview

Docusaurus uses [static site generation](https://docusaurus.io/docs/deployment), so it emits HTML files at build time.

Using Glean's [indexing API](https://developers.glean.com/api-info/indexing/documents/bulk-indexing) and HTML parsing to fill in metadata fields, we made the first successful index request.

The loop was closed by writing a custom CI plugin for [Drone](https://docs.drone.io/) to run the indexer automatically whenever documentation files are edited.

A Docusaurus :md-tag{tag="JS"} plugin prepares the metadata, the :md-tag{tag="Python"} client pushes the documents to Glean, and the whole process runs as a :md-tag{tag="Docker"}-based CI plugin.
