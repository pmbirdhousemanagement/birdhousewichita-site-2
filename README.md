# birdhousewichita-site 2
birdhousewichita site

## Blog post share block

Every post gets the share row (LinkedIn, Facebook, X, Email, Copy link) twice: under the byline and above "Back to blog" at the end. Copy it from `blog/wichita-investing.html` (the `<div class="share">` block, the `.share`/`.sh` CSS, and the copy-link `<script>` before `</body>`), then replace the post URL and title in the share links.

## Google reviews banner

The scrolling reviews on the home page live in `index.html` between the `GOOGLE REVIEWS BANNER` comments. The card list is in there twice (COPY 1 and COPY 2) so the loop has no gap.

To add a review:

1. Copy one `<li class="card rv-card" ...>` line in COPY 1 and paste it at the end of that list. Change the review text (word for word from Google), the name (first name + last initial) and the label.
2. Paste the same line at the end of COPY 2, without `tabindex="0"`.
3. Update the "5.0 stars from 9 Google reviews" line above the banner.

Only reviews with written text get a card; star-only ratings count toward the total.
