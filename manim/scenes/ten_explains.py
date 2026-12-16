"""Calm TEN narration pilot: static intentional pose per teaching beat."""
from pathlib import Path
import json
from PIL import Image
import numpy as np
from manim import Scene, ImageMobject, Group, VGroup, Text, RoundedRectangle, FadeIn, FadeOut, UP, DOWN, RIGHT, LEFT, WHITE, GOLD, TEAL

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "ten_lesson.json").read_text())

class TENExplains(Scene):
    def construct(self):
        self.camera.background_color = "#132A2A"
        gold = "#F2D18D"
        cream = "#FFF3D3"
        title = Text("The Scroll of Hidden Values", color=gold, font_size=43).to_edge(UP,buff=.4)
        subtitle = Text("Expanded form", color=cream,font_size=27).next_to(title,DOWN,buff=.16)
        teacher = RoundedRectangle(width=4.15,height=4.95,corner_radius=.2,stroke_color=gold,fill_color="#1C3531",fill_opacity=1).move_to(LEFT*4.55+DOWN*.12)
        board = RoundedRectangle(width=8.2,height=4.95,corner_radius=.2,stroke_color=gold,fill_color="#203D38",fill_opacity=1).move_to(RIGHT*2.05+DOWN*.12)
        ten_label=Text("TEN",font_size=27,color=gold).move_to(LEFT*4.55+DOWN*2.25)
        self.add(title,subtitle,teacher,board,ten_label)
        poses={}
        # Hold a single expressive pose per beat; no repetitive loop.
        for action,i in (("explain",2),("point",3),("celebrate",2)):
            strip=Image.open(ROOT/"assets"/"ten"/(action+".webp")).convert("RGBA")
            frame=strip.crop((362*i,0,362*(i+1),362))
            poses[action]=ImageMobject(np.array(frame)).scale_to_fit_height(4.0).move_to(LEFT*4.55+UP*.1)
        current_pose=None
        timing=json.loads((ROOT/".voice"/"timing.json").read_text())
        def board_content(row):
            number=row["number"]
            header=Text(number,font_size=56,color=gold).move_to(RIGHT*2.05+UP*1.45)
            cards=VGroup()
            for digit,label,term in zip(row["digits"],row["places"],row["values"]):
                card=RoundedRectangle(width=1.78,height=1.54,corner_radius=.1,stroke_color="#6AB9A2",fill_color="#17332D",fill_opacity=1)
                place=Text(label,font_size=20,color=cream).move_to(card.get_center()+UP*.49)
                d=Text(digit,font_size=34,color=gold).move_to(card.get_center())
                v=Text(term,font_size=26,color=WHITE).move_to(card.get_center()+DOWN*.48)
                cards.add(VGroup(card,place,d,v))
            cards.arrange(buff=.12).move_to(RIGHT*2.05+UP*.02)
            expression=Text(number+" = "+" + ".join(v for v in row["values"] if v!="0"),font_size=35,color="#9EF4D2")
            if expression.width>7.45: expression.scale_to_fit_width(7.45)
            expression.move_to(RIGHT*2.05+DOWN*1.48)
            return VGroup(header,cards,expression)
        caption=None
        shown=None
        def beat(i,action,display):
            nonlocal caption, shown, current_pose
            if shown is not None: self.remove(shown)
            if caption is not None: self.remove(caption)
            if current_pose is not None: self.remove(current_pose)
            current_pose=poses[action]
            self.add(current_pose)
            if display is not None: self.add(display)
            shown=display
            line=DATA["beats"][i]
            label=Text(line["caption"],font_size=26,color=cream,line_spacing=.7)
            if label.width>12.6: label.scale_to_fit_width(12.6)
            label.to_edge(DOWN,buff=.35)
            caption=label;self.add(caption)
            # Exact frame-aligned hold, external narration muxed after rendering.
            self.wait(timing["beats"][i]["frames"]/30,frozen_frame=True)
        intro=VGroup(Text("Every digit has a value.",font_size=37,color=gold),Text("Break a number into its parts.",font_size=26,color=cream)).arrange(DOWN,buff=.4).move_to(RIGHT*2.05)
        beat(0,"explain",intro)
        beat(1,"point",board_content(DATA["examples"][0]))
        beat(2,"explain",board_content(DATA["examples"][1]))
        ending=VGroup(Text("You found the hidden values!",font_size=36,color=gold),Text("Now try one on your own.",font_size=27,color=cream)).arrange(DOWN,buff=.4).move_to(RIGHT*2.05)
        beat(3,"celebrate",ending)
