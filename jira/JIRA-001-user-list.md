<!-- 真實需求 -->
# Title
會員列表頁

## Background
需要一個會員列表頁，供管理者查看會員資料。

## Page Goal
快速查看會員資料，並能依名稱搜尋。

## UI Description
- 頁面上方顯示「會員列表」標題
- 標題右側保留一個新增按鈕
- 標題下方有搜尋區
- 搜尋區只有一個 name 關鍵字輸入框與查詢按鈕
- 下方顯示 table
- table 欄位包含 id、name、email、status

## Data Fields
- id: number
- name: string
- email: string
- status: 'active' | 'inactive'

## Interactions
- 可依 name 搜尋
- 初始進頁即顯示全部資料
- 當搜尋沒有結果時顯示空狀態文案

## Validation / Notes
- 使用 mock data
- UI 先簡潔即可
- 不需要 modal

## Acceptance Criteria
- 可進入會員列表頁
- 可顯示會員資料
- 可依 name 搜尋
- build 成功