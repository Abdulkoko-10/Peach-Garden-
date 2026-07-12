const content = `
    const observer = new ResizeObserver(entries => {
      for (let entry of entries) {
        const { width: newWidth, height: newHeight } = entry.contentRect;
        // handle resize
      }
    });
    observer.observe(canvas);
`;
