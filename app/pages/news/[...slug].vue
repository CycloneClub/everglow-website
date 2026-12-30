<script setup lang="ts">
import type { TocLink } from '@nuxt/content'
import { articleDate, seoPath } from '#shared/utils/seo'

const i18n = useI18n()

const route = useRoute()
const { locale } = useI18n()
const { data: page } = await useAsyncData(route.path, () =>
  queryCollection(newsCollectionKey(locale.value)).path(route.path).first(),
)

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true,
  })
}

const { title = null, image = null, date = null } = page.value ?? {}
useHead(() => ({
  title: page.value?.title || i18n.t('head.subtitles.news'),
}))
useSeoMeta({
  description: () => page.value?.description?.trim() || i18n.t('head.descriptions.news'),
})
const site = useSiteConfig()
const localePath = useLocalePath()
const modifiedDates = useRuntimeConfig().public.seoModifiedAt as Record<string, string>
useSchemaOrg([
  defineArticle(computed(() => ({
    '@type': 'BlogPosting',
    'headline': page.value?.title,
    'description': page.value?.description,
    'datePublished': articleDate(page.value?.date),
    'dateModified': modifiedDates[seoPath(route.path)],
    'image': page.value?.image ? new URL(page.value.image, site.url).href : undefined,
    'inLanguage': locale.value,
    'mainEntityOfPage': { '@id': `${new URL(seoPath(route.path), site.url).href}#webpage` },
    'author': {
      '@type': 'Organization',
      'name': i18n.t('meta.team'),
      'url': new URL(localePath('/about'), site.url).href,
    },
  }))),
])
const links: TocLink[] = page.value?.body.toc?.links ?? []

const clearPageAnchor = () => {
  navigateTo('#')
}
</script>

<template>
  <div class="news">
    <div class="news-container">
      <div class="news-content">
        <div class="article">
          <div class="article-content">
            <div
              v-if="image"
              class="article-title"
              @click="clearPageAnchor"
            >
              <img
                :src="image"
                :alt="title || $t('head.subtitles.news')"
                :title="title || $t('head.subtitles.news')"
              >
              <div class="title-container">
                <h1
                  class="text"
                  @click.prevent.stop
                >
                  {{ title }}
                </h1>
              </div>
            </div>
            <h1
              v-else
              class="article-title-noimage"
            >
              {{ title }}
            </h1>
            <div class="article-head">
              <div class="avatar">
                <img
                  src="/icon.png"
                  alt=""
                >
              </div>
              <div class="info">
                <h2 class="author">
                  {{ $t('meta.team') }}
                </h2>
                <div class="meta-info">
                  <div class="date">
                    <Icon name="line-md:pencil" />
                    <span class="text">{{ date }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="article-body">
              <ContentRenderer
                class="markdown"
                :value="page"
              />
            </div>
          </div>
        </div>
        <div class="toc">
          <CommonContentToc :links />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .news {
    margin-top: var(--header-height);

    .news-container {
      min-height: 800px;
      padding-bottom: 3rem;
      display: flex;
      justify-content: center;

      .news-content {
        width: 90%;

        max-width: 1200px;
        display: flex;
        justify-content: space-between;
        flex-direction: column;

        .article {
          padding-top: 3rem;
          width: 100%;

          .article-content {
            display: flex;
            flex-direction: column;

            .article-body :deep(img) {
              object-fit: cover;
            }

            .article-title {
              font-family: var(--font-family-article-body);
              height: 25rem;
              width: 100%;
              position: relative;
              cursor: pointer;

              img {
                height: 100%;
                width: 100%;
                object-fit: cover;
                object-position: center;
              }

              .title-container {
                position: absolute;
                display: flex;
                width: 100%;
                bottom: 0;

                .text {
                  cursor: default;
                  font-size: 3rem;
                  font-weight: 700;
                  user-select: all;
                  margin: 1.5rem;
                  padding: 0.75rem 1rem;
                  color: var(--everglow-font-color-3);
                  border: 1px solid var(--everglow-trans-blue-1);
                  border-radius: 1rem;
                  backdrop-filter: blur(16px);
                  background-color: var(--everglow-trans-blue-0);
                }
              }
            }

            .article-title-noimage {
              font-family: var(--font-family-article-body);
              font-size: 4rem;
              font-weight: 700;
              user-select: all;
              margin: 2rem 2rem 0;
              padding: 0.75rem 1rem 0;
            }

            .article-head {
              padding: 1.5rem 3rem 0;

              height: 7rem;

              display: flex;
              align-items: center;

              .avatar {
                width: 46px;
                height: 46px;

                img {
                  width: 100%;
                  height: 100%;
                }
              }

              .info {
                height: 100%;
                margin-left: 20px;
                padding: 5px 0;

                display: flex;
                flex-direction: column;
                justify-content: space-between;

                font-family:
                  Satoshi-Variable,
                  Noto Sans SC,
                  -apple-system,
                  system-ui,
                  Segoe UI,
                  Roboto,
                  Ubuntu,
                  Cantarell,
                  Noto Sans,
                  sans-serif,
                  BlinkMacSystemFont,
                  Helvetica Neue,
                  PingFang SC,
                  Hiragino Sans GB,
                  Microsoft YaHei,
                  Arial;

                .author {
                  font-family: var(--font-family-article-title);
                  font-weight: var(--font-weight--normal);
                }

                .meta-info {
                  display: flex;

                  .date {
                    display: flex;
                    align-items: center;

                    .text {
                      margin-left: 5px;
                    }
                  }
                }
              }
            }
          }
        }

        .toc {
          top: var(--header-height);
          position: sticky;
          backdrop-filter: blur(8px);
          overflow-y: auto;
          max-height: calc(100dvh - var(--header-height));

          margin: 0;
          padding: 0;
          width: 100%;
          order: -9999;
          z-index: 1000;
        }
      }
    }
  }

  @media only screen and (min-width: 833px) {
    .news {
      .news-container {
        .news-content {
          width: 80%;

          .article {
            .article-content {
              overflow: hidden;
              border: 1px solid var(--everglow-trans-blue-1);
              border-radius: 15px;
              box-shadow: var(--shadow);

              .article-body {
                .markdown {
                  padding: 30px 60px;
                }
              }
            }
          }
        }
      }
    }
  }

  @media only screen and (min-width: 1024px) {
    .news {
      .news-container {
        .news-content {
          flex-direction: row;
          .article {
            width: calc(100% - 210px);

            .article-content {
              .article-body {
                .markdown {
                  padding: 60px 90px;
                }
              }
            }
          }
          .toc {
            display: block;
            margin-left: 30px;
            padding: 0 1rem;
            width: 210px;
            order: 9999;
          }
        }
      }
    }
  }
</style>
