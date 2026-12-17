# Anek UI subsets

`anek-ui-telugu-600.woff2` and `anek-ui-devanagari-600.woff2` contain only the
glyphs for the language labels (తెలుగు, हिंदी) and the decorative hero words, so
English pages stay light. Source: @fontsource/anek-telugu and anek-devanagari
5.3.1 (SIL Open Font License 1.1). If you change a decorative word, rebuild:

    pip install fonttools brotli
    pyftsubset node_modules/@fontsource/anek-telugu/files/anek-telugu-telugu-600-normal.woff2 \
      --text="తెలుగు నేర్చుకో నిరూపించు సహాయం" --layout-features='*' --flavor=woff2 \
      --output-file=packages/brand/fonts/anek-ui-telugu-600.woff2
    pyftsubset node_modules/@fontsource/anek-devanagari/files/anek-devanagari-devanagari-600-normal.woff2 \
      --text="हिंदी सीखो साबित करो" --layout-features='*' --flavor=woff2 \
      --output-file=packages/brand/fonts/anek-ui-devanagari-600.woff2
