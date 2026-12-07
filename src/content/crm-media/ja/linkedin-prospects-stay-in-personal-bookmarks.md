---
title: "LinkedInで見つけた相手が、個人のブックマークに残ったまま"
slug: "linkedin-prospects-stay-in-personal-bookmarks"
lang: "ja"
category: "input"
pain: "LinkedInの営業候補が個人の保存先に残り、チームのコンタクトに入らない"
feature: "Chrome拡張「Revenue CRMに保存」"
screens: "LinkedInのプロフィール／Sales Navigator→「Revenue CRMに保存」→結果の「開く」"
segment: "b2b"
edition: "b2b"
b2b_categories: ["standard", "contractor", "services", "reseller"]
sources: "integrations/chrome-extension/README.md / integrations/chrome-extension/content.js / integrations/chrome-extension/extract.js / integrations/chrome-extension/options.js / integrations/chrome-extension/background.js / src/app/api/v1/contacts/linkedin/route.ts / src/lib/linkedin/save.ts / src/lib/business-card/import.ts / src/lib/business-card/records.ts / src/app/demos/demos-client.tsx / integrations/chrome-extension/content.css / src/components/contact-form-fields.tsx"
date: 2026-12-04
author: "Revenue CRM CS担当"
---
LinkedInで見つけた相手をチームの連絡先に残すなら、Chrome拡張「Revenue CRMに保存」で、必要な人を選んで保存します。この記事は、拡張が導入済みで、保存先の組織と書き込み用のAPIキーを設定した人向けです。未導入の場合は、先に[拡張機能の説明ページ](/crm/chrome-extension/)で、できることとデータの扱いを確認してください。

たとえば営業担当が、紹介を頼みたい人をLinkedInで見つけた。ブックマークには入れたものの、チームの顧客管理システムには残していない。翌週、別の担当者も同じ相手を調べ直す。見つける仕事と、チームに渡す仕事が分かれたままなのです。

## 保存する相手を、開いている画面で選ぶ

プロフィールではその人、Sales Navigatorのリストや検索結果ではチェックを入れた人だけを保存します。表示された候補すべてを自動で集める操作ではありません。

LinkedInのプロフィールやSales Navigatorのリード画面で、右下の「Revenue CRMに保存」を押します。リスト・検索結果では、保存したい人の左にチェックを入れ、「チェックした人をRevenue CRMに保存」を押します。一度に保存できるのは100人までです。

ページを自動でめくったり、別の人のプロフィールを開いて回ったりはしません。保存後に1人ずつ結果を確かめられる人数に絞ります。

## 名前とURLを起点に、読めた情報を残す

保存するのは、画面から読めた名前・会社・役職・見出し・地域・URLです。画面の種類によって読める項目が違い、メールアドレスや電話番号を探して補う機能ではありません。

新しく作るコンタクトの流入元は「SNS」です。見出しや地域は「LinkedInから保存」というメモとともに残り、会社も作成・紐付けされます。ただし、会社名が読めなければ会社との紐付けはできません。

既存の相手だとURLなどで判定できた場合は、基本は空欄だけを埋めます。すでにメモがある人には、見出しや地域も追記されません。例外として、LinkedIn欄がSales NavigatorのリードURLになっている人は、プロフィールURLが分かった時点でそちらに置き換えます。同じ人か判定できない場合まで、必ず重複を防げるとは考えないでください。

## 押した後は、相手ごとの結果を読む

保存ボタンを押したら、各人の名前の横に出る結果を確認します。「新しく保存」「既存の人の空欄を更新」「すでに保存済み」は、それぞれ違う結果です。

ゴミ箱にいる相手は「ゴミ箱にある人のため見送り」、URLを読めなければ「名前かURLが読めず見送り」と出ます。名前が読めない人は送られず、結果の一覧にも出ません。一括で押したことと、全員が新しく登録されたことは同じではありません。

結果の「開く」からコンタクトを確認できます。会社・役職・URLが想定どおりかを見て、既存情報がある場合は読み取った情報と照合します。候補を保存しただけで、連絡や配信への同意を得たことにはなりません。

## 最初は1人を、保存先まで確かめる

最初に、拡張機能の設定で「接続を確かめる」を押し、表示された組織名を確認します。読み取り専用のキーという表示なら、書き込みのできるキーが必要です。APIキーは他人に送ったり、スクリーンショットに写したりしないでください。

保存する相手を1人選び、結果とコンタクトを確認します。個人のブックマークを増やすだけで終わらず、次の担当者が同じ相手の記録を開けるところまでを、ひと続きの仕事にします。

[Revenue CRMのデモ](https://crm.consilegy.com/demos?edition=demo&lang=ja)の「スタートアップ・中小企業（標準版）」で、保存先となるコンタクト画面を確認できます。拡張の設定やLinkedInからの保存は、共有デモでは実行しないでください。
