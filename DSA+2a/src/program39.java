public class program39 {
    static double findMedian(int[] a, int[] b) {
        if(a.length > b.length) return findMedian(b, a);
        int x = a.length, y = b.length;
        int l = 0, r = x;
        while(l <= r) {
            int px = (l + r) / 2;
            int py = (x + y + 1) / 2 - px;
            int maxX = (px == 0) ? Integer.MIN_VALUE : a[px - 1];
            int minX = (px == x) ? Integer.MAX_VALUE : a[px];
            int maxY = (py == 0) ? Integer.MIN_VALUE : b[py - 1];
            int minY = (py == y) ? Integer.MAX_VALUE : b[py];
            if(maxX <= minY && maxY <= minX) {
                if((x + y) % 2 == 0) return (Math.max(maxX, maxY) + Math.min(minX, minY)) / 2.0;
                return Math.max(maxX, maxY);
            } else if(maxX > minY) r = px - 1;
            else l = px + 1;
        }
        return 0.0;
    }
    
    public static void main(String[] args) {
        int[] a = {1, 3};
        int[] b = {2};
        System.out.println("Median: " + findMedian(a, b));
    }
}
