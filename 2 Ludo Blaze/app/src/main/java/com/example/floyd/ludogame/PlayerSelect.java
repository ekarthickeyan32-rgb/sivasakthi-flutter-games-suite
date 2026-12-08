package com.example.floyd.ludogame;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.view.View;

public class PlayerSelect extends Activity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_player_select);
    }

    public void Start2Players(View view){
        Intent i = new Intent(PlayerSelect.this, Game.class);
        i.putExtra("totalPlayers", 2);
        startActivity(i);
    }

    public void Start3Players(View view){
        Intent i = new Intent(PlayerSelect.this, Game.class);
        i.putExtra("totalPlayers", 3);
        startActivity(i);
    }

    public void Start4Players(View view){
        Intent i = new Intent(PlayerSelect.this, Game.class);
        i.putExtra("totalPlayers", 4);
        startActivity(i);
    }
}
