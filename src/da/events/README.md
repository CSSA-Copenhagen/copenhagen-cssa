---
title: "Aktiviteter og nyheder"
description: "Kultur, sport, faglig udveksling og møder mellem studerende."
pageLayout: home
# The page sits in the events collection folder; without this the theme adds a mobile outline bar.
outline: false
config:
  - type: PageIntro
    label: "Aktiviteter"
  - type: custom
---

<!-- The news and photo sections are shared with the home page: edit them in ../README.md. -->

<HomeSection cards="media" label="Nyt fra CSSA">

<!-- @include: ../README.md#updates -->

</HomeSection>

<HomeSection label="Aktiviteter">

## Seneste aktiviteter

Artikler vises efter udgivelsesdato. Hver aktivitet viser også datoen for arrangementet.

<EventCards />

</HomeSection>

<HomeSection cards="media" label="Fotoalbum">

<!-- @include: ../README.md#highlights -->

</HomeSection>
