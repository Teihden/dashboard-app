import { Suspense, lazy } from "react";
import type { FC } from "react";
import { Title } from "@shared/ui/title";
import { Section } from "@shared/ui/section";
import { LogoCarousel, logoCarouselMock } from "@entities/logoCarousel";
import { cfgs, mainSliderStyles, latestVideosSliderStyles } from "@shared/ui/slider";
import { MediaCard, mediaCardMock, latestVideosMediaCardStyles } from "@entities/mediaCard";
import styled, { useTheme } from "styled-components";
import ContentLoader from "react-content-loader";
import { ErrorBoundary } from "react-error-boundary";
import { useMediaQuery } from "styled-breakpoints/use-media-query";
import { WithIndicator } from "@entities/withIndicator";
import { InlineCluster, Inline, Stack } from "@bedrock-layout/primitives";
import { Link } from "react-router";
import { Btn } from "@shared/ui/btn";
import IconChevronRight from "@shared/assets/images/icons/icon-chevron-right.svg?react";
import { PostCardContainer } from "@entities/postCardContainer";
import { useTranslation } from "react-i18next";

const LazyMainSlider = lazy(() => import("@shared/ui/slider")
  .then((module) => ({ default: styled(module.Slider)`${mainSliderStyles}` })));

const LazyLatestVideosSlider = lazy(() => import("@shared/ui/slider")
  .then((module) => ({ default: styled(module.Slider)`${latestVideosSliderStyles}` })));

const LatestVideosMediaCard = styled(MediaCard)`${latestVideosMediaCardStyles}`;

/**
 * Renders the main landing page.
 *
 * @returns Index page component.
 */
export const IndexPage: FC = () => {
  const theme = useTheme();
  const { t: tCommon } = useTranslation("common");
  const { t: tPages } = useTranslation("pages");
  const isTabletAbove = useMediaQuery(theme.bp.up("tablet"));
  const isTabletDown = useMediaQuery(theme.bp.down("tablet"));
  const isMobileDown = useMediaQuery(theme.bp.down("mobile"));

  /**
   * Computes the skeleton loader height for sliders based on the current breakpoint.
   *
   * @returns Loader height for the current viewport.
   */
  const getSliderContentLoaderHeight = () => isMobileDown
    ? 320
    : isTabletDown
      ? 368
      : 448;

  return (
    <>
      <Section className={"visually-hidden"}>
        <Title level={1}>{tPages(($) => $.index.title)}</Title>
      </Section>

      <Section
        withContainer={false}
      >
        <LogoCarousel {...logoCarouselMock.main} />
      </Section>

      <Section>
        <Suspense
          fallback={(
            <ContentLoader
              viewBox={`0 0 1652 ${String(getSliderContentLoaderHeight())}`}
              height={getSliderContentLoaderHeight()}
              width={1652}
              title={"Slider"}
              backgroundColor={theme.placeholder.bg}
              foregroundColor={theme.placeholder.foregroundColor}
              preserveAspectRatio={"none"}
            >
              <rect
                x={0}
                y={0}
                rx={theme.default.borderRadius}
                ry={theme.default.borderRadius}
                width={1652}
                height={getSliderContentLoaderHeight()}
              />
            </ContentLoader>
          )}
        >
          <ErrorBoundary
            fallback={(
              <Title
                level={2}
                variantLevel={4}
                css={`
                  color: ${theme.palette.secondary["100"]};
                `}
              >
                {tCommon(($) => $.componentLoadingError)}
              </Title>
            )}
          >
            <LazyMainSlider
              swiperCfg={cfgs.mainCfg}
              slides={mediaCardMock.main.map(({ id, props }) => ({
                id,
                content: <MediaCard {...props} />,
              }))}
            />
          </ErrorBoundary>
        </Suspense>
      </Section>

      <Section
        headerSlot={(
          <InlineCluster
            gap={"size7"}
            align={"center"}
            justify={"space-between"}
          >
            <WithIndicator variant={"primary"}>
              <Title level={2} variantLevel={4}>{tPages(($) => $.index.latestVideos)}</Title>
            </WithIndicator>
            {isTabletDown && (
              <Btn
                as={Link}
                variant={"tertiary"}
                text={tCommon(($) => $.showAll)}
                icon={<IconChevronRight />}
                iconSize={18}
                iconPosition={"right"}
                to={"./"}
              />
            )}
          </InlineCluster>
        )}
        css={`
          padding: 8rem 0;
          background: ${theme.mode === "light" ? theme.palette.gray["100"] : theme.palette.washDark["100"]};

          @media ${theme.bp.down("mobile")} {
            padding: 5rem 0;
          }
        `}
      >
        <Suspense
          fallback={(
            <ContentLoader
              viewBox={`0 0 1652 ${String(getSliderContentLoaderHeight())}`}
              height={getSliderContentLoaderHeight()}
              width={1652}
              title={"Latest Videos"}
              backgroundColor={theme.placeholder.bg}
              foregroundColor={theme.placeholder.foregroundColor}
              preserveAspectRatio={"none"}
            >
              <rect
                x={0}
                y={0}
                rx={theme.default.borderRadius}
                ry={theme.default.borderRadius}
                width={1652}
                height={getSliderContentLoaderHeight()}
              />
            </ContentLoader>
          )}
        >
          <ErrorBoundary
            fallback={(
              <Title
                level={2}
                variantLevel={4}
                css={`
                  color: ${theme.palette.secondary["100"]};
                `}
              >
                {tCommon(($) => $.componentLoadingError)}
              </Title>
            )}
          >
            <LazyLatestVideosSlider
              isLazyLoadingSlide={false}
              swiperCfg={cfgs.latestVideosCfg}
              slides={mediaCardMock.latestVideosTablet.map(({ id, props }, i) => ({
                id,
                content: (
                  <Inline
                    align={"center"}
                    css={`
                      height: 100%;
                      gap: 3rem;
                    `}
                  >
                    <MediaCard
                      {...props}
                    />
                    {isTabletAbove && (
                      <Stack
                        gap={"size8"}
                      >
                        {mediaCardMock.latestVideosDesktop[i * 2] && (
                          <LatestVideosMediaCard
                            {...mediaCardMock.latestVideosDesktop[i * 2]}
                          />
                        )}
                        {mediaCardMock.latestVideosDesktop[i * 2 + 1] && (
                          <LatestVideosMediaCard
                            {...mediaCardMock.latestVideosDesktop[i * 2 + 1]}
                          />
                        )}
                      </Stack>
                    )}
                  </Inline>
                ),
              }))}
            />
          </ErrorBoundary>
        </Suspense>
      </Section>

      <Section
        headerSlot={(
          <WithIndicator variant={"primary"}>
            <Title level={2} variantLevel={4}>{tPages(($) => $.index.popularPosts)}</Title>
          </WithIndicator>
        )}
      >
        <PostCardContainer />
      </Section>
    </>
  );
};
