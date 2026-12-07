---
title: "Customer contracts are in the system. Your reseller share is still in a spreadsheet."
slug: "reseller-share-terms-live-in-spreadsheets"
lang: "en"
category: "operate"
pain: "Reseller teams keep vendor share terms outside the customer contract system and repeatedly look up recurring and first-year rates."
feature: "Product-level vendor and share terms in the reseller edition"
screens: "Products → Vendor and share (admins and managers only) → Edit terms; Recurring share (%); First-year share (%, optional); Save; Subscriptions → Terms / Share (mo)"
segment: "b2b"
edition: "b2b"
b2b_categories: ["reseller"]
sources: "src/app/(dashboard)/products/products-view.tsx / src/app/(dashboard)/products/product-terms-panel.tsx / src/app/(dashboard)/products/page.tsx / src/app/api/products/[id]/margin/route.ts / src/lib/subscriptions/margin.ts / src/lib/subscriptions/terms.ts / src/app/(dashboard)/subscriptions/subscriptions-view.tsx / src/app/(dashboard)/subscriptions/page.tsx / src/lib/editions/index.ts / src/app/api/subscriptions/route.ts / supabase/migrations/058_subscriptions.sql / src/components/app-sidebar.tsx / src/app/(dashboard)/settings/members/members-view.tsx"
date: 2026-12-01
author: "Revenue CRM Customer Support"
---
In the reseller edition, Revenue CRM lets you store share terms against a product and use them for contracts that have no terms of their own. That gives the team a place to check the basis of a calculation without reopening a vendor spreadsheet for every customer.

Picture a month-end contract review. The customer amount is easy to find, but someone remembers that the vendor pays a different percentage in year one. The person who maintains the terms sheet is away. The review stops while colleagues work out which version of the agreement to use.

## The missing piece is the basis of the calculation

A reseller's customer revenue and its own share are different amounts. A first-year rate, an ongoing rate and a referral fee can also mean different things. Showing the sales total does not explain which terms produced your share.

A useful starting rule is to put the default against the product and exceptions against individual contracts. You can then check where each contract gets its terms before relying on the total.

## Set the product's default terms in Products

Open **Products** in the reseller edition. Below the list is **Vendor and share (admins and managers only)**. It is available to workspace members with the owner, admin or manager role. This panel is specific to the reseller edition. The share-related columns in Subscriptions have the same role restriction. If Products is missing from the sidebar, set **View** at the top of the sidebar to **All**.

Use the pencil button for an existing product. In **Vendor (company)**, search for and choose an existing company. This field does not create a new vendor company.

Enter **Recurring share (%)**. If year one uses a different percentage, add **First-year share (%, optional)**. **Referral fee (one-time, optional)** is a fixed amount rather than another rate. An empty field means no value has been set; zero is an explicit condition. Select **Save**, then check the terms shown when the editor closes. If an error appears, reload and check both the vendor and the terms: the vendor may have changed even if saving the terms failed.

This panel sets share terms, not a purchase cost. For a contract calculated as selling price less cost, enter the cost on that individual contract.

## Contract terms replace product terms as a set

In **Subscriptions**, a contract linked to the product uses the product's terms when it has none of its own. The **Terms** column adds **(product)** to identify that source.

If the contract has even one term of its own, it uses that set alone. The system does not fill the gaps from the product. Entering only a referral fee on the contract therefore does not automatically retain the product's recurring percentage. In that case the monthly share column shows a dash. The fee is separate from monthly share. For contracts created through this screen, it appears as Referral fees this month in the month the contract was added.

Changing a product's terms can change the displayed calculations for contracts that use them. This is not a way to freeze a historical set of terms on every contract. For contracts created through this screen, the first-year period runs for 12 months from the date the contract was added to Revenue CRM. It does not use the start date in the agreement. The screen does not show or let you edit that timestamp. Setting a product-level first-year rate for contracts already past year one can therefore produce the wrong rate after you enter them. If you set only the first-year rate and leave recurring share empty, the rate becomes 0% in year two.

**Share (mo)** is calculated from contract information. It does not confirm that a vendor has paid or that a settlement is complete.

## Check one product and one contract first

Choose one frequently sold product and enter the terms agreed with its vendor. Then find a contract linked to it. Check the **(product)** label in **Terms** and that **Rate** shows the percentage you expect. For exceptions, use **Your share** in the contract editor. Select **Use product terms** to return to the default. For an exception contract, check that its own terms are complete, because they replace the default as a set.

Start with a contract whose calculation you can explain. That makes it easier to review the remaining contracts for the same product and spot exceptions without changing everything at once.

Open the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-reseller&lang=en) and select **SaaS resellers** to open the reseller edition. If products are present, the share-terms panel appears below the product list. In the shared demo, view the screens without saving terms.
