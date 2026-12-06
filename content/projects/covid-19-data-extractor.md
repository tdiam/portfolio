---
title: COVID-19 data extractor
description: Data extraction tool
tags:
  - js
  - css
dateStart: Nov 2020
dateEnd: Nov 2020
image: /projects/covid-19-data-extractor.png
links:
  - title: Website
    url: https://lab.tdiam.me/nyrros/prefectures.html
---

Client-side tool to extract COVID-19 case counts by regional unit from Greek public health reports.

<!--more-->

During the pandemic, [@Nyrros](https://x.com/Nyrros) collected and published daily COVID-19 data in Greece.

After seeing a mention that collecting the case counts by region from the National Public Health Organization report took him 10 minutes every day, I [offered](https://x.com/Nyrros/status/1328791179555713028) to write an HTML tool to automate this.

The tool was designed to be mobile-friendly and simple: paste the report text, choose an output format, and copy the result (spreadsheet, JSON, or plain text).

The app runs fully on the browser, with no server-side processing.

### Technical overview

- :md-tag{tag="JS"} parses the text in the browser and matches region names, normalizing Greek accents and using edit distance as a fallback for imperfect matches.
- [Milligram](https://milligram.io/) provides the UI styles, with custom :md-tag{tag="CSS"} for the responsive layout and dark mode.
