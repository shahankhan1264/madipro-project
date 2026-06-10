import java.util.LinkedList;

public class program30 {

    static LinkedList<Integer> merge(
            LinkedList<Integer> a,
            LinkedList<Integer> b) {

        LinkedList<Integer> result = new LinkedList<>();

        int i = 0, j = 0;

        while (i < a.size() && j < b.size()) {
            if (a.get(i) < b.get(j)) {
                result.add(a.get(i));
                i++;
            } else {
                result.add(b.get(j));
                j++;
            }
        }

        while (i < a.size()) {
            result.add(a.get(i));
            i++;
        }

        while (j < b.size()) {
            result.add(b.get(j));
            j++;
        }

        return result;
    }

    public static void main(String[] args) {

        LinkedList<Integer> list1 = new LinkedList<>();
        list1.add(5);
        list1.add(7);
        list1.add(8);

        LinkedList<Integer> list2 = new LinkedList<>();
        list2.add(10);
        list2.add(20);

        LinkedList<Integer> flat = merge(list1, list2);

        System.out.println(flat);
    }
}
