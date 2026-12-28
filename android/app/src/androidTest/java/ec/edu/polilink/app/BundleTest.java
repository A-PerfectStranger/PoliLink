package ec.edu.polilink.app;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import android.content.Context;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import java.io.InputStream;
import org.junit.Test;
import org.junit.runner.RunWith;

@RunWith(AndroidJUnit4.class)
public class BundleTest {
    @Test
    public void includesWebApp() throws Exception {
        Context app = InstrumentationRegistry.getInstrumentation().getTargetContext();
        assertEquals("ec.edu.polilink.app", app.getPackageName());
        try (InputStream html = app.getAssets().open("public/index.html")) {
            assertTrue(html.read() != -1);
        }
    }
}
