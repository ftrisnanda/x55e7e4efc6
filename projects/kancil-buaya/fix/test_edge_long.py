import asyncio, os, ssl, sys
import edge_tts.communicate as _comm
_comm._SSL_CTX = ssl.create_default_context(cafile="/run/hatch/egress-tls/ca-bundle.pem")
from edge_tts import Communicate
async def main():
    proxy = os.environ.get("https_proxy") or os.environ.get("HTTPS_PROXY")
    c = Communicate("Di tepi sungai yang lebar, hiduplah seekor kancil yang cerdik.",
                    "id-ID-GadisNeural", rate="+0%",
                    proxy=proxy, connect_timeout=30, receive_timeout=180)
    await c.save("fix/test/test-gadis.mp3")
    print("SAVED")
asyncio.run(main())
