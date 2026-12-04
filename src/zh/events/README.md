---
title: "活动拾光"
description: "文化、体育、学术交流与新生相聚。"
pageLayout: home
# The page sits in the events collection folder; without this the theme adds a mobile outline bar.
outline: false
config:
  - type: PageIntro
    label: "活动"
  - type: custom
---

<!-- The news and photo sections are shared with the home page: edit them in ../README.md. -->

<HomeSection cards="media" label="学联消息">

<!-- @include: ../README.md#updates -->

</HomeSection>

<HomeSection label="活动">

## 活动记录

按文章发布日期查看活动记录，举办时间在各条目中单独标注。

<EventCards />

</HomeSection>

<HomeSection cards="media" label="照片回顾">

<!-- @include: ../README.md#highlights -->

</HomeSection>
