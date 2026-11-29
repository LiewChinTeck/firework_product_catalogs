from pathlib import Path
from shutil import which
from subprocess import run
from tempfile import TemporaryDirectory


def main():
    media = Path(__file__).resolve().parent / "public/2026/media/fireworks"
    videos = media / "videos"
    images = media / "images"

    if not videos.is_dir():
        raise SystemExit(f"Video folder missing: {videos}")

    files = sorted(p for p in videos.iterdir() if p.is_file() and p.suffix.lower() == ".mp4")
    if not files:
        raise SystemExit(f"No MP4 files found in {videos}")

    ffmpeg = which("ffmpeg")
    if not ffmpeg:
        raise SystemExit("Install FFmpeg, add it to PATH, then reopen the terminal.")

    images.mkdir(exist_ok=True)
    failed = 0
    with TemporaryDirectory(dir=images) as tmp:
        frame = Path(tmp) / "frame.webp"
        for video in files:
            target = images / f"{video.stem}.webp"
            result = run([
                ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-i", str(video),
                "-map", "0:V:0", "-frames:v", "1", "-c:v", "libwebp", "-quality", "85", str(frame)
            ])
            if result.returncode or not frame.exists() or not frame.stat().st_size:
                frame.unlink(missing_ok=True)
                failed += 1
                print(f"Failed: {video.name}")
                continue
            frame.replace(target)
            print(f"Saved: {target.name}")

    print(f"{len(files) - failed} thumbnails saved, {failed} failed.")
    return int(bool(failed))


if __name__ == "__main__":
    raise SystemExit(main())