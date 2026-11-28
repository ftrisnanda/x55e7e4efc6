"""Compare two frames pixel-wise. Usage:
python3 compare_frames.py <a.png|jpg> <b.png|jpg>
Prints mean abs diff (0-255 scale), per-channel means, % pixels with
abs diff >10 and >25, and max diff. A PNG render vs a JPEG q92 screenshot
of the same scene carries a JPEG noise floor (typically mean ~0.5-1.5)."""
import sys
import numpy as np
from PIL import Image

a = np.asarray(Image.open(sys.argv[1]).convert('RGB'), dtype=np.float32)
b = np.asarray(Image.open(sys.argv[2]).convert('RGB'), dtype=np.float32)
assert a.shape == b.shape, f'shape mismatch {a.shape} vs {b.shape}'
d = np.abs(a - b)
print(f'shape={a.shape} files={sys.argv[1]} vs {sys.argv[2]}')
print(f'mean_abs_diff={d.mean():.4f} /255  ({d.mean()/255*100:.4f}% of full scale)')
print(f'per_channel_mean R={d[...,0].mean():.4f} G={d[...,1].mean():.4f} B={d[...,2].mean():.4f}')
print(f'pct_pixels_maxchannel_diff>10: {(d.max(axis=2) > 10).mean()*100:.3f}%')
print(f'pct_pixels_maxchannel_diff>25: {(d.max(axis=2) > 25).mean()*100:.3f}%')
print(f'max_diff={d.max():.0f}  median_diff={np.median(d):.4f}')
