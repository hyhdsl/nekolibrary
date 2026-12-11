# syntax=docker/dockerfile:1
FROM golang:1.26-bookworm AS build
ARG GOPROXY=https://proxy.golang.org,direct
ENV GOPROXY=$GOPROXY
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags "-s -w" -o /out/nekolibrary ./cmd/nekolibrary && \
    CGO_ENABLED=0 go build -trimpath -ldflags "-s -w" -o /out/nekolibrary-helper ./cmd/nekolibrary-helper && \
    CGO_ENABLED=0 go build -trimpath -ldflags "-s -w" -o /out/nekolibrary-web ./cmd/nekolibrary-web

FROM debian:bookworm-slim
RUN apt-get update && \
    apt-get install -y --no-install-recommends ca-certificates curl tzdata && \
    rm -rf /var/lib/apt/lists/* && \
    useradd --system --uid 10001 --user-group --home-dir /opt/nekolibrary nekolibrary && \
    mkdir -p /opt/nekolibrary/bin /var/lib/nekolibrary /srv/books && \
    chown -R nekolibrary:nekolibrary /var/lib/nekolibrary
COPY --from=build /out/nekolibrary /out/nekolibrary-helper /out/nekolibrary-web /opt/nekolibrary/bin/
ENV PATH="/opt/nekolibrary/bin:$PATH" \
    NEKOLIBRARY_DATA_DIR=/var/lib/nekolibrary \
    TZ=Asia/Shanghai
USER nekolibrary
WORKDIR /opt/nekolibrary
EXPOSE 7070 7080
CMD ["nekolibrary-helper"]
