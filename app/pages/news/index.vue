<script setup lang="ts">
const { t, locale } = useI18n()
useHead(() => ({
  title: t('head.subtitles.news'),
}))
useSeoMeta({
  description: () => t('head.descriptions.news'),
})

const { path } = useRoute()
const { data: list } = await useAsyncData(path, () =>
  queryCollection(newsCollectionKey(locale.value))
    .where('path', 'LIKE', path + '%')
    .order('date', 'DESC')
    .all(),
)
</script>

<template>
  <div class="news">
    <header class="news-hero">
      <h1 class="news-hero-title">
        {{ t('head.subtitles.news') }}
      </h1>
      <p class="news-hero-description">
        {{ t('head.descriptions.news') }}
      </p>
    </header>
    <NewsList>
      <NewsItem
        v-for="(item, index) in list"
        :key="index"
        :news-item="item"
      />
    </NewsList>
  </div>
</template>

<style lang="scss" scoped>
  .news {
    padding: 100px 100px;
  }

  .news-hero {
    max-width: 800px;
    margin: 0 auto 3.5rem;

    .news-hero-title {
      font-family: var(--font-family-article-title);
      font-size: 3rem;
      color: var(--everglow-font-color-3);

      &::after {
        content: '';
        display: block;
        width: 3.5rem;
        height: 3px;
        margin-top: 1rem;
        border-radius: 2px;
        background: linear-gradient(to right, var(--everglow-blue-5), transparent);
      }
    }

    .news-hero-description {
      margin-top: 1.25rem;
      font-family: var(--font-family-article-body);
      font-size: 1.0625rem;
      line-height: 1.8;
      color: var(--everglow-font-color-1);
    }
  }

  @media only screen and (max-width: 833px) {
    .news {
      padding: 100px 30px;
    }

    .news-hero {
      margin-bottom: 2.5rem;

      .news-hero-title {
        font-size: 2.25rem;
      }
    }
  }
</style>
