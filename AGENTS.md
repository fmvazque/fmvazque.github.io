# Guide for coding agents

Source of [fabiovazquez.com](https://fabiovazquez.com/), Fabio Vazquez's personal site: one page, built by GitHub Pages with Jekyll. There is no JavaScript build, test suite or CI.

## Rules

- **Merging to `main` publishes the site.** Work on a branch, open a pull request, and merge only when Fabio says so. For visible changes, show desktop and phone screenshots first.
- **This repo is public.** That includes commit messages and pull requests. Don't add personal details, or facts about Fabio's work that Fabio hasn't approved for the site.
- **Don't invent content.** Titles, dates, venues and links come from Fabio or a source you checked.

## Where things are

| To change | Edit |
| --- | --- |
| Intro, page description, share image details | `index.md` |
| Books, articles, talks | `_data/works.yml` |
| Roles, education, the awards sentence | `_data/experience.yml` |
| Page structure, section menu, visitor counter | `_layouts/home.html` |
| How one entry is displayed | `_includes/works.html` |
| Styles | `assets/css/style.scss` |

## Content

- Add works and jobs in the data files, not in the HTML. List the newest first, and undated works last.
- Put `lang: pt` on every work in Portuguese. It sets the language for screen readers, and in Articles it shows the Brazilian flag. Without it, an article gets the US flag.
- `title` and `venue` are required. `year`, `url` and `cover` are optional.
- The current role appears in three places: the intro and the `description` in `index.md`, and the first role in `_data/experience.yml`. Keep them consistent.
- Experience shows no dates and names no individual awards. This is deliberate.
- Write in plain, short sentences.

## Design

- Keep it light and monochrome: white background, black and grey text, one font, no framework. The small article flags are the only color.
- The layout becomes a single column at 860px. Check a wide window and a phone width of about 390px.
- A new section needs an entry in the layout's menu too.
- The font file covers Latin characters only.

## Preview locally

You need Ruby and Bundler. Keep the preview files outside the repo. From the repo root:

```sh
mkdir -p /tmp/site-preview
cat > /tmp/site-preview/Gemfile <<'EOF'
source "https://rubygems.org"
gem "github-pages", group: :jekyll_plugins
gem "webrick"
EOF
cat > /tmp/site-preview/local.yml <<'EOF'
github: {is_project_page: false, build_revision: local}
EOF

export BUNDLE_GEMFILE=/tmp/site-preview/Gemfile
export PAGES_REPO_NWO=fmvazque/fmvazque.github.io LANG=C.UTF-8
bundle install
bundle exec jekyll serve --config _config.yml,/tmp/site-preview/local.yml -d /tmp/site-preview/_site
```

Then open <http://localhost:4000>. `local.yml` stands in for values that GitHub supplies on the live site, so the build doesn't need GitHub access. Leave `JEKYLL_ENV` unset, because a production build does need it.

## Before you open a pull request

- The build finishes without errors or warnings, and the page looks right at both widths.
- `/tmp/site-preview/_site` holds only files meant for visitors. Jekyll publishes any other file in the repo root, so add files that aren't part of the site to `exclude` in `_config.yml`.
