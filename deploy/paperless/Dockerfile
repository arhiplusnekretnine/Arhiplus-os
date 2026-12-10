# Regional OCR support for Bosnian, Croatian and Serbian Latin.
# Build this image locally; keep the runtime Paperless network isolated.
FROM ghcr.io/paperless-ngx/paperless-ngx:latest

USER root
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       tesseract-ocr-bos \
       tesseract-ocr-hrv \
       tesseract-ocr-srp-latn \
    && rm -rf /var/lib/apt/lists/*
