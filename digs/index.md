---
layout: page
title: Digital Systems
permalink: /digs/
---


{% assign module_notes = site.pages
    | where_exp: "page", "page.path contains 'digs/notes/'"
    | sort: "weight" %}

{% if module_notes.size > 0 %}
## Notes

{% for note in module_notes %}
- [{{ note.title | default: note.name }}]({{ note.url | relative_url }})
{% endfor %}
{% else %}
No notes have been added yet.

Add Markdown files to `digs/notes/` to publish them under `/digs/notes/`.
{% endif %}
