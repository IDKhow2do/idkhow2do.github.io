# design/icon-vendor/

以下图标来自 MacTahoe-icon-theme（作者 Vince Liu，GPL-3.0，https://github.com/vinceliuice/MacTahoe-icon-theme）。
SVG 源文件原样保存在本目录（日历去掉了写死的日期），许可证全文见 COPYING。

- finder.svg ← apps/file-manager.svg
- apps.svg ← apps/view-app-grid.svg
- reader.svg ← apps/gnome-books.svg
- posts.svg ← apps/tomboy.svg
- photos.svg ← apps/shotwell.svg
- music.svg ← apps/gnome-music.svg
- guestbook.svg ← apps/internet-mail.svg
- about.svg ← apps/addressbook.svg
- calendar.svg ← apps/calendar.svg
- weather.svg ← apps/indicator-weather.svg
- todo.svg ← apps/gnome-todo.svg
- browser.svg ← apps/safari.svg
- settings.svg ← apps/preferences-system.svg
- calculator.svg ← apps/calc.svg
- terminal.svg ← apps/terminal.svg
- trash.svg ← places/user-trash.svg
- trash-full.svg ← places/user-trash-full.svg
- folder.svg ← places/folder.svg
- doc-md.svg ← mimes/text-markdown.svg

重新生成：`node tools/icons-vendor.mjs <MacTahoe 克隆目录> && python3 tools/icons.py`
