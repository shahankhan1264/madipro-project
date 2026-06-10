public class program40 {
    static int findPeak(int[] a) {
        int l = 0, r = a.length - 1;
        while(l < r) {
            int m = l + (r - l) / 2;
            if(a[m] > a[m + 1]) r = m;
            else l = m + 1;
        }
        return l;
    }
    
    public static void main(String[] args) {
        int[] a = {1, 2, 3, 1};
        System.out.println("Peak index: " + findPeak(a));
    }
}
