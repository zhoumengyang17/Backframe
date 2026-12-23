#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Repository smoke tests for Backframe.

Run with: python -m unittest discover -s tests -v
Requires Node.js 18+ on PATH (same as the build).
"""
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LOCAL = ROOT / "local"

JS_FILES = [
    "app.js",
    "panel-ux.js",
    "motion.js",
    "pay-config.js",
    "assets/brands-inline.js",
    "assets/devices-inline.js",
    "assets/thumbs-inline.js",
    "assets/vendor/gsap.min.js",
    "assets/vendor/ScrollTrigger.min.js",
    "assets/vendor/mp4-muxer.js",
    "assets/vendor/libheif-bundle.js",
    "assets/vendor/h264-mp4-encoder.web.js",
]


class BackframeRepoTest(unittest.TestCase):
    def test_required_files_exist(self):
        for rel in [
            "README.md",
            "CHANGELOG.md",
            "LICENSE",
            "THIRD-PARTY-NOTICES.md",
            "说明.txt",
            "local/index.html",
            "local/build-inline.mjs",
            "docs/index.html",
            "docs/assets/editor-dark.jpg",
            "examples/README.md",
        ]:
            self.assertTrue((ROOT / rel).is_file(), f"missing {rel}")

    def test_javascript_syntax(self):
        for rel in JS_FILES + ["build-inline.mjs"]:
            path = LOCAL / rel
            result = subprocess.run(
                ["node", "--check", str(path)],
                capture_output=True,
                text=True,
            )
            self.assertEqual(result.returncode, 0, f"{rel}: {result.stderr}")

    def test_device_manifest_assets_exist(self):
        text = (LOCAL / "assets" / "device-manifest.js").read_text(encoding="utf-8")
        uris = re.findall(r'"(assets/devices/[^"]+\.webp)"', text)
        self.assertGreaterEqual(len(set(uris)), 100)
        self.assertIn("assets/devices/ricohgriv.webp", uris)
        missing = [u for u in set(uris) if not (LOCAL / u).is_file()]
        self.assertEqual(missing, [], f"missing device images: {missing[:5]}")

    def test_single_file_build_is_offline(self):
        result = subprocess.run(
            ["node", str(LOCAL / "build-inline.mjs")],
            cwd=str(ROOT),
            capture_output=True,
            text=True,
        )
        self.assertEqual(result.returncode, 0, result.stderr)
        html_path = ROOT / "Backframe.html"
        self.assertTrue(html_path.is_file())
        html = html_path.read_text(encoding="utf-8")
        external = re.findall(
            r'(?:src|href)="(?!data:|#|mailto:)([^"]+)"', html
        )
        self.assertEqual(external, [], f"external references remain: {external[:5]}")
        self.assertIn("data:image/webp;base64,", html)
        self.assertIn("data:image/svg+xml;base64,", html)


if __name__ == "__main__":
    unittest.main()