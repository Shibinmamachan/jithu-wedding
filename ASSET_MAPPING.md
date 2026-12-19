# Asset mapping — your 8 Gemini illustrations → the 10 story scenes

| Your upload | Content | File in `src/assets/images/` | Used in |
|---|---|---|---|
| `Gemini_Generated_Image__2_.png` | Church exterior, morning light | `scene1.jpg` | Scene 1 (opening), Scene 6 (camera approaches doors), Scene 10 (finale zoom-out) |
| `Gemini_Generated_Image__3_.png` | Jithu walking the garden path | `scene2.jpg` | Scene 2 (first shot) |
| `Gemini_Generated_Image__4_.png` | Sandra in the garden | `scene2b.jpg` | Scene 2 (second shot) |
| `Gemini_Generated_Image__5_.png` | Couple meeting, smiling | `scene3.jpg` | Scene 3 (slow push-in to faces) |
| `Gemini_Generated_Image__1_.png` | Couple hand in hand, golden light | `scene4.jpg` | Scene 4 |
| `Gemini_Generated_Image__6_.png` | Proposal with ring | `scene5.jpg` | Scene 5 |
| `Gemini_Generated_Image__7_.png` | Couple at the church altar | `scene6.jpg` | Scene 6 (altar), 7 (bridal entrance), 8 (close-ups), 9 (rings), Final screen arch |
| `Gemini_Generated_Image__8_.png` | Save-the-date card | `final-card.jpg` | Final screen (card + download) |

## Gaps (you supplied 8 images, the brief has 10 scenes)
Scenes 7, 8, 9 and 10 reuse existing art with different camera moves/crops. To upgrade any of them,
generate a new image and drop it into `src/assets/images/` named `scene7.jpg` … `scene10.jpg`
(png/webp also work). It is picked up automatically — no code change. Ideal new images:
- scene 6: Jithu alone at the altar  - scene 7: Sandra walking down the aisle, doors open
- scene 8: close-up of joined hands  - scene 9: close-up of ring exchange
- scene 10: couple leaving the church under falling petals
(Camera focal points in `StorySection.jsx` were tuned to the current art; adjust `origin=` if needed.)
