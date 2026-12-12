package com.autoos.launcher

import android.app.Activity
import android.content.Intent
import android.os.Bundle
import android.view.View
import android.view.WindowInsets
import android.view.WindowInsetsController
import android.widget.TextView
import androidx.core.content.ContextCompat
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        hideSystemBars()
        setContentView(R.layout.activity_main)

        findViewById<TextView>(R.id.clock).text =
            SimpleDateFormat("HH:mm", Locale.JAPAN).format(Date())

        val navigationCards = listOf(
            R.id.card_navigation,
            R.id.card_music,
            R.id.card_vehicle,
            R.id.card_assistant
        )

        navigationCards.forEach { cardId ->
            findViewById<View>(cardId).setOnClickListener {
                openBestMatchingApp(cardId)
            }
        }
    }

    private fun hideSystemBars() {
        window.statusBarColor = ContextCompat.getColor(this, R.color.autoos_background)
        window.navigationBarColor = ContextCompat.getColor(this, R.color.autoos_background)
        window.insetsController?.apply {
            hide(WindowInsets.Type.statusBars() or WindowInsets.Type.navigationBars())
            systemBarsBehavior =
                WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        }
    }

    private fun openBestMatchingApp(cardId: Int) {
        val intent = when (cardId) {
            R.id.card_navigation -> Intent(Intent.ACTION_VIEW).apply {
                data = android.net.Uri.parse("geo:0,0?q=FUJI")
            }
            R.id.card_music -> Intent(Intent.ACTION_VIEW).apply {
                type = "audio/*"
            }
            R.id.card_vehicle -> Intent("android.settings.SETTINGS")
            else -> Intent(Intent.ACTION_ASSIST)
        }

        runCatching {
            startActivity(intent)
        }.onFailure {
            findViewById<TextView>(R.id.status_message).text =
                getString(R.string.action_unavailable)
        }
    }
}
